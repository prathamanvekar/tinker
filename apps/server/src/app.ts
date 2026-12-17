import {profileRoutes} from "./profile.js";
import { projects } from "./projects.js";
import { learning } from "./learning.js";
import { compatibilityRoutes } from "./compatibilityRoutes.js";
import { settingsRoutes } from "./settingsRoutes.js";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { exampleDirectory } from "./paths.js";
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import { randomBytes, createHash } from "node:crypto";
import mongoose from "mongoose";
import { z } from "zod";
import { User, Session, Project } from "./models.js";
import { exec, repository } from "./git.js";
import { codexStatus } from "./codex.js";
import { credentials } from "./personalize.js";
export const app = express();
app.use(helmet());
app.use(express.json({ limit: "32kb" }));
app.use(cookieParser());
app.use("/api", (req, res, next) => {
  if (
    !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
    req.headers.origin &&
    req.headers.origin !== (process.env.WEB_ORIGIN || "http://127.0.0.1:5173")
  ) {
    res.status(403).json({ error: "Request origin is not allowed." });
    return;
  }
  next();
});
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const auth = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(10).max(128),
});
app.use("/api/auth", rateLimit({ windowMs: 60000, limit: 30 }));
for (const action of ["register", "login"])
  app.post("/api/auth/" + action, async (req, res) => {
    const input = auth.parse(req.body);
    let user = await User.findOne({ email: input.email });
    if (action === "register") {
      if (user) {
        res.status(409).json({ error: "This email is already registered." });
        return;
      }
      user = await User.create({
        email: input.email,
        password: await bcrypt.hash(input.password, 12),
      });
    } else if (
      !user ||
      !(await bcrypt.compare(input.password, user.password!))
    ) {
      res.status(401).json({ error: "Email or password is incorrect." });
      return;
    }
    const token = randomBytes(32).toString("hex");
    await Session.create({
      token: hash(token),
      user: String(user!._id),
      expires: new Date(Date.now() + 7 * 86400000),
    });
    res
      .cookie("tinker", token, {
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 86400000,
        path: "/",
      })
      .json({ email: user!.email, suggestions: user!.suggestions });
  });
app.get("/api/status", async (_req, res) => {
  let gitState;
  try {
    gitState = {
      state: "ready",
      detail: (
        await exec("git", ["--version"], { timeout: 5000 })
      ).stdout.trim(),
    };
  } catch {
    gitState = {
      state: "missing",
      detail: "Install Git and restart the server.",
    };
  }
  res.json({
    node: {
      state: [22, 24, 26].includes(Number(process.versions.node.split(".")[0]))
        ? "ready"
        : "needs-attention",
      detail: process.version + " · Node 22, 24 or 26 LTS supported",
    },
    git: gitState,
    mongodb: {
      state: mongoose.connection.readyState === 1 ? "ready" : "missing",
      detail:
        mongoose.connection.readyState === 1
          ? "Connected"
          : "Start MongoDB, then recheck.",
    },
    codex: await codexStatus(),
  });
});
app.use("/api", async (req, res, next) => {
  const session =
    req.cookies.tinker &&
    (await Session.findOne({
      token: hash(req.cookies.tinker),
      expires: { $gt: new Date() },
    }));
  if (!session) {
    res.status(401).json({ error: "Please log in to continue." });
    return;
  }
  res.locals.user = session.user;
  res.locals.session = session.token;
  next();
});
app.post("/api/example", async (_req, res) => {
  const source = exampleDirectory;
  const directory = path.join(
    os.homedir(),
    ".tinker",
    "checkout-pricing-planner",
  );
  await fs.mkdir(directory, { recursive: true });
  for (const name of ["checkout.mjs", "pricing.mjs"]) {
    try {
      await fs.copyFile(path.join(source, name), path.join(directory, name), 2);
    } catch (e: any) {
      if (e.code !== "EEXIST") throw e;
    }
  }
  try {
    await repository(directory);
  } catch {
    await exec("git", ["init", directory]);
  }
  const canonical = await repository(directory);
  let project = await Project.findOne({
    user: res.locals.user,
    directory: canonical,
  });
  if (!project)
    project = await Project.create({
      user: res.locals.user,
      name: "Checkout & Pricing",
      description: "Included compatibility example",
      url: "",
      directory: canonical,
    });
  res.json(project);
});
app.get("/api/me", async (_req, res) => {
  const u = await User.findById(res.locals.user);
  res.json({ email: u?.email, suggestions: u?.suggestions });
});
app.post("/api/logout", async (_req, res) => {
  credentials.delete(res.locals.session);
  await Session.deleteOne({ token: res.locals.session });
  res.clearCookie("tinker").json({ ok: true });
});
app.patch("/api/me", async (req, res) => {
  await User.updateOne(
    { _id: res.locals.user },
    z.object({ suggestions: z.boolean() }).parse(req.body),
  );
  res.json({ ok: true });
});
projects(app);
learning(app);
compatibilityRoutes(app);
settingsRoutes(app);
profileRoutes(app);
app.use(
  (
    error: any,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    if (res.headersSent) return;
    if (error instanceof z.ZodError) {
      res.status(400).json({
        error: error.issues
          .map((i) => i.path.join(".") + ": " + i.message)
          .join("; "),
      });
      return;
    }
    if (error?.code === 11000) {
      res.status(409).json({ error: "This record already exists." });
      return;
    }
    res.status(400).json({
      error:
        mongoose.connection.readyState !== 1
          ? "MongoDB is unavailable. Start MongoDB and recheck setup."
          : error.message || "Request failed.",
    });
  },
);
