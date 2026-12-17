import { detect } from "../../../packages/shared/src/index.js";
import type { Express } from "express";
import { z } from "zod";
import mongoose from "mongoose";
import { Project, Message, Task, Report, Analysis } from "./models.js";
import { repository, clone, git } from "./git.js";
import { submit, cancel } from "./tasks.js";
export function projects(app: Express) {
  const projectInput = z.object({
    name: z.string().trim().min(1).max(80),
    description: z.string().max(500).default(""),
    url: z.string().default(""),
    directory: z.string().min(1).max(1000),
    clone: z.boolean().default(false),
  });
  app.get("/api/projects", async (_req, res) =>
    res.json(
      await Project.find({ user: res.locals.user }).sort({ createdAt: -1 }),
    ),
  );
  app.post("/api/projects", async (req, res) => {
    const p = projectInput.parse(req.body);
    const directory = p.clone
      ? await clone(p.url, p.directory)
      : await repository(p.directory, p.url || undefined);
    res.json(await Project.create({ ...p, directory, user: res.locals.user }));
  });
  app.use("/api/projects/:id", async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(404).json({ error: "Project not found." });
      return;
    }
    const project = await Project.findOne({
      _id: req.params.id,
      user: res.locals.user,
    });
    if (!project) {
      res.status(404).json({ error: "Project not found." });
      return;
    }
    res.locals.project = project;
    next();
  });
  app.get("/api/projects/:id", async (_req, res) => {
    const p = res.locals.project;
    let repo: any;
    try {
      await repository(p.directory, p.url || undefined);
      repo = {
        state: "ready",
        branch: await git(p.directory, ["branch", "--show-current"]),
        files: await git(p.directory, ["status", "--short"]),
      };
    } catch (e: any) {
      repo = { state: "needs-attention", error: e.message };
    }
    res.json({
      project: p,
      repo,
      messages: await Message.find({
        user: res.locals.user,
        project: String(p._id),
      }),
      tasks: await Task.find({ user: res.locals.user, project: String(p._id) })
        .sort({ createdAt: -1 })
        .limit(10),
    });
  });
  app.patch("/api/projects/:id", async (req, res) => {
    const p = projectInput.parse(req.body);
    const directory = await repository(p.directory, p.url || undefined);
    Object.assign(res.locals.project, {
      name: p.name,
      description: p.description,
      url: p.url,
      directory,
      thread:
        directory !== res.locals.project.directory
          ? undefined
          : res.locals.project.thread,
    });
    await res.locals.project.save();
    res.json(res.locals.project);
  });
  app.delete("/api/projects/:id", async (_req, res) => {
    const id = String(res.locals.project._id);
    if (
      (await Task.exists({
        project: id,
        state: { $in: ["queued", "running"] },
      })) ||
      (await Analysis.exists({
        project: id,
        state: { $in: ["queued", "running"] },
      }))
    )
      throw new Error("Cancel the active task before removing this project.");
    await Promise.all([
      Project.deleteOne({ _id: id }),
      Message.deleteMany({ project: id }),
      Task.deleteMany({ project: id }),
      Report.deleteMany({ project: id }),
      Analysis.deleteMany({ project: id }),
    ]);
    res.json({ ok: true });
  });
  app.post("/api/projects/:id/tasks", async (req, res) => {
    const v = z
      .object({
        prompt: z.string().trim().min(1).max(12000),
        mode: z.enum(["ask", "build"]),
        key: z.string().uuid(),
      })
      .parse(req.body);
    res.json(
      await submit(
        res.locals.user,
        res.locals.project,
        v.prompt,
        v.mode,
        v.key,
      ),
    );
  });
  app.post("/api/projects/:id/tasks/:task/cancel", async (req, res) => {
    const task = await Task.findOne({
      _id: req.params.task,
      user: res.locals.user,
      project: req.params.id,
    });
    if (!task) {
      res.status(404).json({ error: "Task not found." });
      return;
    }
    cancel(String(task._id));
    res.json({ ok: true });
  });
  app.get("/api/projects/:id/learning-context", async (_req, res) => {
    const project = String(res.locals.project._id);
    const messages = await Message.find({
      user: res.locals.user,
      project,
      role: "user",
    })
      .sort({ createdAt: -1 })
      .limit(100);
    res.json({ mentioned: detect(messages.map((m) => m.text).join(" ")) });
  });
  app.get("/api/projects/:id/events", async (req, res) => {
    res.set({
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });
    res.flushHeaders();
    let busy = false;
    const send = async () => {
      if (busy) return;
      busy = true;
      try {
        const tasks = await Task.find({
          user: res.locals.user,
          project: req.params.id,
        })
          .sort({ createdAt: -1 })
          .limit(10);
        res.write("data: " + JSON.stringify(tasks) + "\n\n");
      } catch {
        res.write("event: error\ndata: {}\n\n");
      } finally {
        busy = false;
      }
    };
    void send();
    const timer = setInterval(() => void send(), 1500);
    req.on("close", () => clearInterval(timer));
  });
}
