import { Analysis } from "../src/models.js";
import { analysisRuntime } from "../src/planner/analysis.js";
import { snapshot } from "../src/planner/snapshot.js";
import { exampleDirectory } from "../src/paths.js";
import { fixture } from "./fixtures/analysis.js";
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { app } from "../src/app.js";
import { User, Task, Project } from "../src/models.js";
import { exec, repository, clone, github } from "../src/git.js";
import { check } from "../src/compatibility.js";
import { personalized, credentials, personalize } from "../src/personalize.js";
import {
  taskRuntime,
  submit,
  interruptUnfinished,
  cancel,
} from "../src/tasks.js";
import { detect, upgradePath } from "../../../packages/shared/src/index.js";
let mongo: MongoMemoryServer;
let directory: string;
let project: any;
let uid: string;
const alice = request.agent(app);
const bob = request.agent(app);
before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  directory = await fs.mkdtemp(path.join(os.tmpdir(), "tinker test "));
  await exec("git", ["init", directory]);
  await exec("git", [
    "-C",
    directory,
    "-c",
    "user.name=Tinker",
    "-c",
    "user.email=test@example.com",
    "commit",
    "--allow-empty",
    "-m",
    "initial",
  ]);
});
after(async () => {
  await mongoose.disconnect();
  await mongo?.stop();
  if (directory) await fs.rm(directory, { recursive: true, force: true });
});
test("authentication, ownership, validation and persistent progress", async () => {
  assert.equal(
    (
      await alice
        .post("/api/auth/register")
        .send({ email: "Alice@EXAMPLE.COM", password: "a-long-password" })
    ).status,
    200,
  );
  const u = await User.findOne({ email: "alice@example.com" });
  uid = String(u!._id);
  assert.notEqual(u!.password, "a-long-password");
  assert.equal((await alice.get("/api/me")).body.email, "alice@example.com");
  assert.equal(
    (
      await bob
        .post("/api/auth/login")
        .send({ email: "alice@example.com", password: "wrong-password" })
    ).status,
    401,
  );
  await bob
    .post("/api/auth/register")
    .send({ email: "bob@example.com", password: "b-long-password" });
  project = (
    await alice.post("/api/projects").send({ name: "Space path", directory })
  ).body;
  assert.ok(project._id);
  assert.equal((await bob.get("/api/projects/" + project._id)).status, 404);
  assert.equal(
    (
      await bob
        .patch("/api/projects/" + project._id)
        .send({ name: "stolen", directory })
    ).status,
    404,
  );
  assert.equal(
    (await alice.post("/api/projects").send({ name: "", directory })).status,
    400,
  );
  assert.equal(
    (
      await alice
        .post("/api/projects")
        .set("Origin", "https://evil.example")
        .send({ name: "x", directory })
    ).status,
    403,
  );
  await alice.put("/api/progress/react").send({ status: "completed" });
  assert.equal((await alice.get("/api/progress")).body[0].status, "completed");
  assert.equal((await bob.get("/api/progress")).body.length, 0);
  await alice.patch("/api/me").send({ suggestions: false });
  assert.deepEqual(
    (await alice.get("/api/projects/" + project._id + "/suggestions")).body,
    [],
  );
  await alice.patch("/api/me").send({ suggestions: true });
});
test("canonical repository roots and safe clone destination", async () => {
  assert.equal(
    (await repository(directory)).toLowerCase(),
    directory.toLowerCase(),
  );
  await assert.rejects(repository("relative/path"));
  await fs.mkdir(path.join(directory, "sub"));
  await assert.rejects(repository(path.join(directory, "sub")));
  assert.throws(() => github("https://user:secret@github.com/x/y"));
  await assert.rejects(
    clone("https://github.com/example/repo", directory),
    /not empty/,
  );
});
test("task lifecycle, idempotency, canonical lock and interrupted restart with mocked Codex", async () => {
  let runs = 0;
  taskRuntime.client = async () =>
    ({
      startThread: () => ({
        runStreamed: async () => ({
          events: (async function* () {
            runs++;
            yield { type: "thread.started", thread_id: "mock-thread" };
            await new Promise((r) => setTimeout(r, 120));
            yield {
              type: "item.completed",
              item: { type: "agent_message", text: "Mocked test response" },
            };
            yield {
              type: "turn.completed",
              usage: {
                input_tokens: 10,
                output_tokens: 3,
                cached_input_tokens: 0,
              },
            };
          })(),
        }),
      }),
      resumeThread: () => {
        throw new Error("not expected");
      },
    }) as any;
  const p = await Project.findById(project._id);
  const key = crypto.randomUUID();
  const task = await submit(uid, p, "Explain React", "ask", key);
  assert.equal(
    String((await submit(uid, p, "Explain React", "ask", key))._id),
    String(task._id),
  );
  await assert.rejects(
    submit(uid, p, "Another task", "ask", crypto.randomUUID()),
    /active task/,
  );
  for (let i = 0; i < 30; i++) {
    if ((await Task.findById(task._id))?.state === "completed") break;
    await new Promise((r) => setTimeout(r, 50));
  }
  assert.equal((await Task.findById(task._id))?.state, "completed");
  assert.equal(runs, 1);
  const suggestions = (
    await alice.get("/api/projects/" + project._id + "/suggestions")
  ).body;
  assert.ok(!suggestions.some((s: any) => s.topic === "react"));
  await Task.create({ state: "running" });
  await interruptUnfinished();
  assert.equal(await Task.countDocuments({ state: "running" }), 0);
});
test("cancellation and provider failure persist honest task states", async () => {
  const p = await Project.findById(project._id);
  async function waitState(id: any, state: string) {
    for (let i = 0; i < 100; i++) {
      if ((await Task.findById(id))?.state === state) return;
      await new Promise((r) => setTimeout(r, 25));
    }
    assert.fail("Task did not reach " + state);
  }
  let ready!: () => void;
  const started = new Promise<void>((resolve) => {
    ready = resolve;
  });
  taskRuntime.client = async () =>
    ({
      resumeThread: () => ({
        runStreamed: async (_p: any, { signal }: any) => ({
          events: (async function* () {
            yield { type: "turn.started" };
            await new Promise((_r, reject) => {
              signal.addEventListener(
                "abort",
                () => reject(new Error("aborted")),
                { once: true },
              );
              ready();
            });
          })(),
        }),
      }),
    }) as any;
  const task = await submit(uid, p, "Wait", "ask", crypto.randomUUID());
  await started;
  cancel(String(task._id));
  await waitState(task._id, "cancelled");
  taskRuntime.client = async () => {
    throw new Error("provider unavailable");
  };
  const failed = await submit(uid, p, "Fail", "ask", crypto.randomUUID());
  await waitState(failed._id, "failed");
});
test("technology detection and malformed personalized output", () => {
  assert.deepEqual(detect("Use React with TypeScript"), [
    "typescript",
    "react",
  ]);
  assert.equal(personalized.safeParse({ example: "x" }).success, false);
  assert.equal(
    personalized.safeParse({ example: "x", why: "y", question: "z" }).success,
    true,
  );
});
test("personalization request is mocked, validated and cached", async () => {
  const original = globalThis.fetch;
  let calls = 0;
  credentials.set("test", {
    provider: "openai",
    model: "mock",
    key: "test-key-12345",
  });
  globalThis.fetch = async () => {
    calls++;
    return new Response(
      JSON.stringify({
        choices: [
          {
            message: {
              content: JSON.stringify({
                example: "Example",
                why: "Reason",
                question: "Question?",
              }),
            },
          },
        ],
      }),
      { status: 200 },
    );
  };
  try {
    const a = await personalize(
      "test",
      "user",
      "project",
      "react",
      "const x = 1",
    );
    assert.deepEqual(
      await personalize("test", "user", "project", "react", "const x = 1"),
      a,
    );
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = original;
    credentials.delete("test");
  }
});
test("real HTTP compatibility matrix and sequential upgrade path", async () => {
  const cells = [];
  for (const c of ["v1", "v2"])
    for (const p of ["v1", "v2", "v3"]) cells.push(await check(c, p));
  assert.deepEqual(
    cells.map((c) => c.passed),
    [true, true, false, false, true, true],
  );
  const route = upgradePath(cells, "v1/v1", "v2/v3");
  assert.ok(route);
  assert.deepEqual(route, ["v1/v1", "v1/v2", "v2/v2", "v2/v3"]);
  assert.equal(upgradePath(cells.slice(0, 1), "v1/v1", "v2/v3"), null);
  for (const c of cells)
    for (const match of c.logs.matchAll(/READY (\d+)/g)) {
      await assert.rejects(fetch("http://127.0.0.1:" + match[1] + "/health"));
    }
});
test("cancelled compatibility processes are cleaned up", async () => {
  const c = new AbortController();
  setTimeout(() => c.abort(), 30);
  const result = await check("v1", "v1", c.signal);
  assert.equal(result.passed, false);
  for (const match of result.logs.matchAll(/READY (\d+)/g))
    await assert.rejects(fetch("http://127.0.0.1:" + match[1] + "/health"));
});

test("repository analysis is mocked, cached, ownership protected, verified locally and invalidated by source edits", async () => {
  const source = path.join(directory, "planner-repo");
  await fs.mkdir(source);
  await exec("git", ["init", source]);
  for (const name of ["checkout.mjs", "pricing.mjs"])
    await fs.copyFile(
      path.join(exampleDirectory, name),
      path.join(source, name),
    );
  await fs.writeFile(path.join(source, ".env"), "SECRET=do-not-send");
  const input = await snapshot(source);
  await fs.utimes(path.join(source, "checkout.mjs"), new Date(), new Date());
  assert.equal((await snapshot(source)).fingerprint, input.fingerprint);
  assert.deepEqual(
    input.files.map((f) => f.path),
    ["checkout.mjs", "pricing.mjs"],
  );
  const p = (
    await alice
      .post("/api/projects")
      .send({ name: "Planner", directory: source })
  ).body;
  let calls = 0;
  analysisRuntime.client = async () =>
    ({
      startThread: (options: any) => {
        assert.equal(options.modelReasoningEffort, "low");
        assert.equal(options.sandboxMode, "read-only");
        assert.ok(options.model);
        return {
          runStreamed: async (prompt: string, turn: any) => {
            assert.ok(!prompt.includes("do-not-send"));
            assert.ok(turn.outputSchema);
            return {
              events: (async function* () {
                calls++;
                yield {
                  type: "item.completed",
                  item: {
                    type: "agent_message",
                    text: JSON.stringify(fixture()),
                  },
                };
                yield {
                  type: "turn.completed",
                  usage: { input_tokens: 20, output_tokens: 10 },
                };
              })(),
            };
          },
        };
      },
    }) as any;
  const key = crypto.randomUUID();
  const route = "/api/projects/" + p._id + "/analysis";
  const first = (await alice.post(route).send({ key })).body;
  assert.ok(first._id);
  for (let i = 0; i < 50; i++) {
    if ((await Analysis.findById(first._id))?.state === "completed") break;
    await new Promise((r) => setTimeout(r, 30));
  }
  assert.equal((await Analysis.findById(first._id))?.state, "completed");
  assert.equal((await alice.post(route).send({ key })).body._id, first._id);
  assert.equal(
    (await alice.post(route).send({ key: crypto.randomUUID() })).body._id,
    first._id,
  );
  assert.equal(calls, 1);
  assert.equal((await bob.get(route)).status, 404);
  const plan = await alice
    .post(route + "/plan")
    .send({ analysisId: first._id, service: "pricing", target: "v3" });
  assert.equal(plan.body.status, "prerequisites");
  assert.equal(plan.body.steps.length, 3);
  const verified = await alice
    .post(route + "/verify")
    .send({ analysisId: first._id });
  assert.equal(verified.status, 200);
  assert.equal(verified.body.tests.length, 6);
  assert.ok(
    verified.body.data.relations.every((r: any) => r.basis === "tested"),
  );
  const tested = await alice
    .post(route + "/plan")
    .send({ analysisId: first._id, service: "pricing", target: "v3" });
  assert.ok(tested.body.steps.every((s: any) => s.evidence === "tested"));
  assert.equal(calls, 1);
  await fs.appendFile(path.join(source, "pricing.mjs"), "\n// changed source");
  assert.equal(
    (
      await alice
        .post(route + "/plan")
        .send({ analysisId: first._id, service: "pricing", target: "v3" })
    ).status,
    400,
  );
  assert.equal(calls, 1);
});
test("analysis errors are persisted without automatic retries", async () => {
  const p = await Project.findOne({ name: "Planner" });
  let calls = 0;
  analysisRuntime.client = async () => {
    calls++;
    throw new Error("model unavailable");
  };
  const response = await alice
    .post("/api/projects/" + p!._id + "/analysis")
    .send({ key: crypto.randomUUID(), refresh: true });
  for (let i = 0; i < 30; i++) {
    if ((await Analysis.findById(response.body._id))?.state === "failed") break;
    await new Promise((r) => setTimeout(r, 30));
  }
  assert.equal((await Analysis.findById(response.body._id))?.state, "failed");
  assert.equal(calls, 1);
});

test("analysis cancellation releases the repository lock and tool attempts fail without retry", async () => {
  const p = await Project.findOne({ name: "Planner" });
  analysisRuntime.client = async () =>
    ({
      startThread: () => ({
        runStreamed: async (_prompt: any, { signal }: any) => ({
          events: (async function* () {
            yield { type: "turn.started" };
            await new Promise((_resolve, reject) =>
              signal.addEventListener(
                "abort",
                () => reject(new Error("cancelled")),
                { once: true },
              ),
            );
          })(),
        }),
      }),
    }) as any;
  const route = "/api/projects/" + p!._id + "/analysis";
  const response = await alice
    .post(route)
    .send({ key: crypto.randomUUID(), refresh: true });
  await new Promise((r) => setTimeout(r, 70));
  await assert.rejects(
    submit(uid, p, "Must remain locked", "ask", crypto.randomUUID()),
    /active task or analysis/,
  );
  await alice.post(route + "/" + response.body._id + "/cancel").send({});
  for (let i = 0; i < 30; i++) {
    if ((await Analysis.findById(response.body._id))?.state === "cancelled")
      break;
    await new Promise((r) => setTimeout(r, 30));
  }
  assert.equal(
    (await Analysis.findById(response.body._id))?.state,
    "cancelled",
  );
  let calls = 0;
  analysisRuntime.client = async () =>
    ({
      startThread: () => ({
        runStreamed: async () => ({
          events: (async function* () {
            calls++;
            yield {
              type: "item.started",
              item: { type: "command_execution", command: "read more files" },
            };
          })(),
        }),
      }),
    }) as any;
  const attempt = await alice
    .post(route)
    .send({ key: crypto.randomUUID(), refresh: true });
  for (let i = 0; i < 30; i++) {
    if ((await Analysis.findById(attempt.body._id))?.state === "failed") break;
    await new Promise((r) => setTimeout(r, 30));
  }
  assert.equal((await Analysis.findById(attempt.body._id))?.state, "failed");
  assert.match(
    (await Analysis.findById(attempt.body._id))?.error,
    /tool execution/,
  );
  assert.equal(calls, 1);
});
