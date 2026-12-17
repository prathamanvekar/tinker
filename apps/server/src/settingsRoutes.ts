import type { Express } from "express";
import { z } from "zod";
import { topics } from "../../../packages/shared/src/index.js";
import { credentials, personalize } from "./personalize.js";
export function settingsRoutes(app: Express) {
  app.put("/api/credentials", async (req, res) => {
    const config = z
      .object({
        provider: z.enum(["openai", "gemini"]),
        key: z.string().min(10).max(500),
        model: z
          .string()
          .regex(/^[a-zA-Z0-9._-]+$/)
          .max(100),
      })
      .parse(req.body);
    credentials.set(res.locals.session, config);
    res.json({ ok: true });
  });
  app.post("/api/projects/:id/personalize", async (req, res) => {
    const { topic, snippet } = z
      .object({ topic: z.enum(topics), snippet: z.string().min(1).max(4000) })
      .parse(req.body);
    res.json(
      await personalize(
        res.locals.session,
        res.locals.user,
        String(res.locals.project._id),
        topic,
        snippet,
      ),
    );
  });
}
