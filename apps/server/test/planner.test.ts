import test from "node:test";
import assert from "node:assert/strict";
import { planUpgrade } from "../../../packages/shared/src/compatibility.js";
import { validateAnalysis } from "../src/planner/schema.js";
import { modelPolicy } from "../src/modelPolicy.js";
import { fixture } from "./fixtures/analysis.js";
test("finds direct and prerequisite upgrades using all dependency states", () => {
  const data = fixture();
  assert.equal(planUpgrade(data, "pricing", "v2").status, "ready");
  const plan = planUpgrade(data, "pricing", "v3");
  assert.equal(plan.status, "prerequisites");
  assert.deepEqual(
    plan.steps.map((s) => [s.service, s.to]),
    [
      ["pricing", "v2"],
      ["checkout", "v2"],
      ["pricing", "v3"],
    ],
  );
  assert.ok(plan.steps.every((s) => s.evidence === "inferred"));
  assert.equal(planUpgrade(data, "checkout", "v2").steps[0].service, "pricing");
});
test("missing evidence never becomes compatible; incompatible combinations do not create a path", () => {
  const data = fixture();
  data.relations = [];
  assert.equal(planUpgrade(data, "checkout", "v2").status, "unknown");
  const blocked = fixture();
  blocked.relations.forEach((r) => (r.status = "incompatible"));
  assert.equal(planUpgrade(blocked, "pricing", "v3").status, "blocked");
});
test("rejects downgrades and handles already-current targets", () => {
  const data = fixture();
  assert.equal(planUpgrade(data, "checkout", "v1").status, "current");
  data.services[0].currentVersion = "v2";
  assert.equal(planUpgrade(data, "checkout", "v1").status, "blocked");
});
test("tested evidence propagates only from executed relationships", () => {
  const data = fixture();
  data.relations.forEach((r) => (r.basis = "tested"));
  assert.equal(planUpgrade(data, "pricing", "v3").steps[0].evidence, "tested");
});
test("schema rejects fabricated files, duplicate services, dangling versions and extra fields", () => {
  assert.ok(validateAnalysis(fixture(), ["checkout.mjs", "pricing.mjs"]));
  const data = fixture();
  data.services[0].evidence = ["secret.mjs"];
  assert.throws(() => validateAnalysis(data, ["checkout.mjs", "pricing.mjs"]));
  const duplicate = fixture();
  duplicate.services.push(duplicate.services[0]);
  assert.throws(() =>
    validateAnalysis(duplicate, ["checkout.mjs", "pricing.mjs"]),
  );
  const bad = fixture();
  bad.relations[0].toVersion = "invented";
  assert.throws(() => validateAnalysis(bad, ["checkout.mjs", "pricing.mjs"]));
  assert.throws(() =>
    validateAnalysis({ ...fixture(), execute: "rm -rf" }, [
      "checkout.mjs",
      "pricing.mjs",
    ]),
  );
});
test("model policy is explicit and uses low effort without a flagship fallback", () => {
  const saved = process.env.CODEX_MODEL;
  const savedAnalysis = process.env.CODEX_ANALYSIS_MODEL;
  delete process.env.CODEX_MODEL;
  delete process.env.CODEX_ANALYSIS_MODEL;
  try {
    assert.deepEqual(modelPolicy(), {
      model: "gpt-6.1-terra",
      modelReasoningEffort: "low",
    });
    process.env.CODEX_ANALYSIS_MODEL = "account-small-model";
    assert.equal(modelPolicy("analysis").model, "account-small-model");
  } finally {
    if (saved !== undefined) process.env.CODEX_MODEL = saved;
    else delete process.env.CODEX_MODEL;
    if (savedAnalysis !== undefined)
      process.env.CODEX_ANALYSIS_MODEL = savedAnalysis;
    else delete process.env.CODEX_ANALYSIS_MODEL;
  }
});

test("unknown current versions block unsupported upgrade claims", () => {
  const data = fixture();
  data.services[0].currentVersion = "unknown";
  data.services[0].versions.unshift("unknown");
  assert.equal(planUpgrade(data, "pricing", "v3").status, "unknown");
});
