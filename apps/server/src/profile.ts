import type { Express } from "express";
import { rateLimit } from "express-rate-limit";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { User, Session } from "./models.js";
import { credentials } from "./personalize.js";
const password = z
  .string()
  .min(10, "Use at least 10 characters.")
  .max(72, "Use no more than 72 characters.")
  .refine(
    (value) => Buffer.byteLength(value, "utf8") <= 72,
    "Password must fit within 72 UTF-8 bytes.",
  );
const change = z
  .object({
    currentPassword: z.string().min(1).max(128),
    newPassword: password,
    confirmPassword: z.string().max(72),
  })
  .strict()
  .refine((input) => input.newPassword === input.confirmPassword, {
    message: "New passwords do not match.",
    path: ["confirmPassword"],
  })
  .refine((input) => input.currentPassword !== input.newPassword, {
    message: "Choose a different new password.",
    path: ["newPassword"],
  });
export function profileRoutes(app: Express) {
  app.post(
    "/api/me/password",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 8,
      keyGenerator: (_req, res) => res.locals.user,
      message: {
        error: "Too many password-change attempts. Try again in 15 minutes.",
      },
    }),
    async (req, res) => {
      const input = change.parse(req.body);
      const user = await User.findById(res.locals.user);
      if (
        !user ||
        !(await bcrypt.compare(input.currentPassword, user.password))
      ) {
        res.status(401).json({ error: "Current password is incorrect." });
        return;
      }
      const hashed = await bcrypt.hash(input.newPassword, 12);
      const updated = await User.updateOne(
        { _id: user._id, password: user.password },
        { $set: { password: hashed } },
      );
      if (!updated.modifiedCount) {
        res
          .status(409)
          .json({
            error:
              "Your password changed during this request. Enter the current password and try again.",
          });
        return;
      }
      const others = await Session.find({
        user: res.locals.user,
        token: { $ne: res.locals.session },
      });
      for (const session of others) credentials.delete(session.token);
      await Session.deleteMany({
        user: res.locals.user,
        token: { $ne: res.locals.session },
      });
      res.json({ ok: true });
    },
  );
}
