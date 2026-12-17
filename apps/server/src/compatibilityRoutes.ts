import type { Express } from "express";
import { z } from "zod";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { Analysis, Project, Report } from "./models.js";
import { exampleDirectory } from "./paths.js";
import { modelPolicy } from "./modelPolicy.js";
import { snapshot } from "./planner/snapshot.js";
import { startAnalysis, cancelAnalysis } from "./planner/analysis.js";
import { planUpgrade } from "../../../packages/shared/src/compatibility.js";
import { check } from "./compatibility.js";
import { acquireRepository } from "./repositoryLock.js";
import { exec, repository } from "./git.js";
const id = z.string().regex(/^[a-f0-9]{24}$/i);
const keyInput = z.object({
  key: z.string().uuid(),
  refresh: z.boolean().default(false),
});
export function compatibilityRoutes(app: Express) {
  app.get("/api/projects/:id/analysis", async (_req, res) => {
    const p = res.locals.project;
    const history = await Analysis.find({
      user: res.locals.user,
      project: String(p._id),
    })
      .sort({ createdAt: -1 })
      .limit(12);
    let preview: any,
      error = "";
    try {
      const context = await snapshot(p.directory);
      preview = {
        fingerprint: context.fingerprint,
        files: context.files.map((f) => f.path),
        bytes: context.bytes,
        omitted: context.omitted,
      };
    } catch (e: any) {
      error = e.message;
    }
    res.json({
      latest: history[0] || null,
      history,
      preview,
      error,
      policy: modelPolicy("analysis"),
      prepareAvailable:
        path.resolve(p.directory).toLowerCase() ===
        path
          .join(os.homedir(), ".tinker", "checkout-pricing-example")
          .toLowerCase(),
    });
  });
  app.post("/api/projects/:id/analysis", async (req, res) => {
    const input = keyInput.parse(req.body);
    res.json(
      await startAnalysis(
        res.locals.user,
        res.locals.project,
        input.key,
        input.refresh,
      ),
    );
  });
  app.post("/api/projects/:id/analysis/:run/cancel", async (req, res) => {
    const record = await Analysis.findOne({
      _id: id.parse(req.params.run),
      user: res.locals.user,
      project: String(res.locals.project._id),
    });
    if (!record) throw new Error("Analysis not found.");
    cancelAnalysis(String(record._id));
    res.json({ ok: true });
  });
  async function selected(req: any, res: any) {
    const record = await Analysis.findOne({
      _id: id.parse(req.body.analysisId),
      user: res.locals.user,
      project: String(res.locals.project._id),
      state: "completed",
    });
    if (!record) throw new Error("Complete an analysis first.");
    const current = await snapshot(res.locals.project.directory);
    if (record.fingerprint !== current.fingerprint)
      throw new Error(
        "Repository source changed. Refresh analysis before calculating an upgrade.",
      );
    return record;
  }
  app.post("/api/projects/:id/analysis/plan", async (req, res) => {
    const input = z
      .object({
        analysisId: id,
        service: z.string().min(1).max(60),
        target: z.string().min(1).max(60),
      })
      .parse(req.body);
    const record = await selected(req, res);
    res.json(planUpgrade(record.data, input.service, input.target));
  });
  app.post("/api/projects/:id/analysis/verify", async (req, res) => {
    z.object({ analysisId: id }).parse(req.body);
    const record = await selected(req, res);
    const directory = await repository(res.locals.project.directory);
    const release = acquireRepository(directory);
    try {
      for (const name of ["checkout.mjs", "pricing.mjs"]) {
        if (
          (await fs.readFile(path.join(directory, name), "utf8")) !==
          (await fs.readFile(path.join(exampleDirectory, name), "utf8"))
        )
          throw new Error(
            "Automatic HTTP checks support only the unchanged compact example. Other repositories retain inferred evidence; no arbitrary commands are executed.",
          );
      }
      const services = record.data.services;
      const checkout = services.find((s: any) => s.id === "checkout"),
        pricing = services.find((s: any) => s.id === "pricing");
      if (
        !checkout ||
        !pricing ||
        checkout.versions.some((v: string) => !["v1", "v2"].includes(v)) ||
        pricing.versions.some((v: string) => !["v1", "v2", "v3"].includes(v))
      )
        throw new Error(
          "Analysis does not match the trusted example service catalogue.",
        );
      const cells = [];
      for (const c of checkout.versions)
        for (const p of pricing.versions)
          cells.push(await check(c, p, undefined, directory));
      const relations = record.data.relations.filter(
        (r: any) => !(r.from === "checkout" && r.to === "pricing"),
      );
      for (const cell of cells)
        relations.push({
          from: "checkout",
          fromVersion: cell.checkout,
          to: "pricing",
          toVersion: cell.pricing,
          status: cell.passed ? "compatible" : "incompatible",
          basis: "tested",
          reason: cell.detail,
          evidence: ["checkout.mjs", "pricing.mjs"],
        });
      record.data = { ...record.data, relations };
      record.tests = cells;
      await record.save();
      res.json(record);
    } finally {
      release();
    }
  });
  app.post("/api/projects/:id/analysis/prepare-example", async (_req, res) => {
    const p = res.locals.project;
    const old = path.join(os.homedir(), ".tinker", "checkout-pricing-example");
    if (path.resolve(p.directory).toLowerCase() !== old.toLowerCase())
      throw new Error(
        "This action is only available for the original included example.",
      );
    const releaseOld = acquireRepository(await repository(p.directory));
    const destination = path.join(
      os.homedir(),
      ".tinker",
      "checkout-pricing-planner",
    );
    let releaseNew: (() => void) | undefined;
    try {
      await fs.mkdir(destination, { recursive: true });
      const realDestination = await fs.realpath(destination);
      releaseNew = acquireRepository(
        process.platform === "win32"
          ? realDestination.toLowerCase()
          : realDestination,
      );
      for (const name of ["checkout.mjs", "pricing.mjs"]) {
        try {
          await fs.copyFile(
            path.join(exampleDirectory, name),
            path.join(destination, name),
            2,
          );
        } catch (e: any) {
          if (e.code !== "EEXIST") throw e;
          if (
            (await fs.readFile(path.join(destination, name), "utf8")) !==
            (await fs.readFile(path.join(exampleDirectory, name), "utf8"))
          )
            throw new Error(
              "Compact example already contains edits. Reconnect it manually; no files were overwritten.",
            );
        }
      }
      try {
        await repository(destination);
      } catch {
        await exec("git", ["init", destination]);
      }
      await Project.updateOne(
        { _id: p._id },
        { directory: await repository(destination), thread: null },
      );
      res.json({ ok: true });
    } finally {
      releaseNew?.();
      releaseOld();
    }
  });
  app.get("/api/projects/:id/reports", async (_req, res) =>
    res.json(
      await Report.find({
        user: res.locals.user,
        project: String(res.locals.project._id),
      }).sort({ createdAt: -1 }),
    ),
  );
}
