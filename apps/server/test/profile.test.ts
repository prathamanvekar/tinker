import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { MongoMemoryServer } from "mongodb-memory-server";
import { app } from "../src/app.js";
import { User } from "../src/models.js";

test("password changes validate credentials and revoke other sessions", async () => {
  const mongo = await MongoMemoryServer.create();
  try {
    await mongoose.connect(mongo.getUri());
    const current = request.agent(app);
    const other = request.agent(app);
    const email = "profile@example.test";
    const oldPassword = "original-password123";
    const newPassword = "replacement-password456";
    assert.equal(
      (await request(app).post("/api/me/password").send({})).status,
      401,
    );
    assert.equal(
      (
        await current
          .post("/api/auth/register")
          .send({ email, password: oldPassword })
      ).status,
      200,
    );
    assert.equal(
      (
        await other
          .post("/api/auth/login")
          .send({ email, password: oldPassword })
      ).status,
      200,
    );
    const change = (currentPassword: string, confirmPassword = newPassword) =>
      current
        .post("/api/me/password")
        .send({ currentPassword, newPassword, confirmPassword });
    assert.equal((await change("incorrect-password")).status, 401);
    assert.equal(
      (await change(oldPassword, "mismatched-password")).status,
      400,
    );
    assert.equal(
      (
        await current
          .post("/api/me/password")
          .send({
            currentPassword: oldPassword,
            newPassword: "short",
            confirmPassword: "short",
          })
      ).status,
      400,
    );
    assert.equal((await change(oldPassword)).status, 200);
    const user = await User.findOne({ email });
    assert.ok(user);
    assert.notEqual(user.password, newPassword);
    assert.equal(await bcrypt.compare(newPassword, user.password), true);
    assert.equal(await bcrypt.compare(oldPassword, user.password), false);
    assert.equal((await current.get("/api/me")).status, 200);
    assert.equal((await other.get("/api/me")).status, 401);
    assert.equal(
      (
        await request(app)
          .post("/api/auth/login")
          .send({ email, password: oldPassword })
      ).status,
      401,
    );
    assert.equal(
      (
        await request(app)
          .post("/api/auth/login")
          .send({ email, password: newPassword })
      ).status,
      200,
    );
  } finally {
    await mongoose.disconnect();
    await mongo.stop();
  }
});
