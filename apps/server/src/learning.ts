import type { Express } from "express";
import { z } from "zod";
import { User, Progress, Message, Task } from "./models.js";
import { topics, detect } from "../../../packages/shared/src/index.js";
export function learning(app: Express) {
  app.get("/api/progress", async (_req, res) =>
    res.json(await Progress.find({ user: res.locals.user })),
  );
  app.put("/api/progress/:topic", async (req, res) => {
    const topic = z.enum(topics).parse(req.params.topic);
    const { status } = z
      .object({ status: z.enum(["started", "completed", "later", "known"]) })
      .parse(req.body);
    res.json(
      await Progress.findOneAndUpdate(
        { user: res.locals.user, topic },
        { status },
        { upsert: true, returnDocument: "after" },
      ),
    );
  });
  app.get("/api/projects/:id/suggestions", async (_req, res) => {
    const user = await User.findById(res.locals.user);
    if (!user?.suggestions) {
      res.json([]);
      return;
    }
    const done = await Progress.find({
      user: res.locals.user,
      status: { $in: ["completed", "later", "known"] },
    });
    const messages = await Message.find({
      project: String(res.locals.project._id),
      role: "user",
    }).limit(30);
    const last = await Task.findOne({
      project: String(res.locals.project._id),
      state: "completed",
    }).sort({ createdAt: -1 });
    const confirmed = detect(last?.diff || "");
    const mentioned = detect(messages.map((m) => m.text).join(" "));
    res.json(
      [...new Set([...confirmed, ...mentioned])]
        .filter((t) => !done.some((p) => p.topic === t))
        .map((topic) => ({
          topic,
          evidence: confirmed.includes(topic)
            ? "Detected in changed code"
            : "Mentioned in conversation",
        })),
    );
  });
}
