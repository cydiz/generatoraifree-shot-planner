import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  compareShotPlans,
  evaluateShotPlan,
  formatComparisonCsv,
  formatPlanCsv,
  formatPlanMarkdown,
  quoteShotCredits,
  validateReferenceFrame,
} from "../index.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(ROOT, "bin", "shot-planner.js");

function runCli(args, stdinText) {
  return spawnSync(process.execPath, [CLI, ...args], {
    input: stdinText,
    encoding: "utf8",
  });
}

test("quoteShotCredits matches Generator AI Free Standard and Cloud live formulas", () => {
  assert.equal(quoteShotCredits({ model: "minimax-h3-standard", scene: "text-to-video", duration: 5, resolution: "native" }), 40);
  assert.equal(quoteShotCredits({ model: "minimax-h3-standard", scene: "text-to-video", duration: 10, resolution: "native" }), 80);
  assert.equal(quoteShotCredits({ model: "minimax-h3-standard", scene: "text-to-video", duration: 15, resolution: "native" }), 120);
  assert.equal(quoteShotCredits({ model: "minimax-h3-standard", scene: "image-to-video", duration: 5, resolution: "native" }), 50);
  assert.equal(quoteShotCredits({ model: "minimax-h3-standard", scene: "first-last-frame", duration: 15, resolution: "native" }), 150);
  assert.equal(quoteShotCredits({ model: "magi-2", scene: "first-last-frame", duration: 5, resolution: "1080p" }), 115);
  assert.equal(quoteShotCredits({ model: "magi-2", scene: "text-to-video", duration: 10, resolution: "1080p" }), 229);
  assert.equal(quoteShotCredits({ model: "veo3.1-fast", scene: "text-to-video", duration: 8, resolution: "1080p" }), 40);
  assert.equal(quoteShotCredits({ model: "veo3.1-fast", scene: "text-to-video", duration: 8, resolution: "4k" }), 183);
  assert.equal(quoteShotCredits({ model: "kling-v4", scene: "text-to-video", duration: 5, resolution: "720p" }), 200);
  assert.equal(quoteShotCredits({ model: "wan3.0-video", scene: "image-to-video", duration: 5, resolution: "1080p" }), 188);
  assert.equal(quoteShotCredits({ model: "muse-video-ext", scene: "text-to-video", duration: 3, resolution: "720p" }), 3);
  assert.equal(quoteShotCredits({ model: "veo3.1-fast", scene: "text-to-video", duration: 5, resolution: "1080p" }), null);
});

test("reference frame short-edge boundary: 320px passes and 319px fails", () => {
  const pass320 = validateReferenceFrame({ width: 640, height: 320, format: "png", sizeMb: 1.0 }, "startFrame");
  assert.equal(pass320.valid, true);
  assert.equal(pass320.shortEdge, 320);

  const fail319 = validateReferenceFrame({ width: 640, height: 319, format: "png", sizeMb: 1.0 }, "startFrame");
  assert.equal(fail319.valid, false);
  assert.match(fail319.errors[0], /319px.*320px/);

  const failSize = validateReferenceFrame({ width: 1280, height: 720, format: "jpg", sizeMb: 10.1 }, "startFrame");
  assert.equal(failSize.valid, false);
  assert.match(failSize.errors[0], /exceeds maximum 10 MB/);
});

test("evaluateShotPlan handles zero shots, exact budget, negative deficit, and FLF aspect mismatch warning", () => {
  const empty = evaluateShotPlan({ projectName: "Empty", budgetCredits: 0, shots: [] });
  assert.equal(empty.valid, true);
  assert.equal(empty.summary.totalCredits, 0);
  assert.equal(empty.summary.remainingCredits, 0);
  assert.equal(empty.summary.budgetStatus, "exact-budget");

  const starter = JSON.parse(fs.readFileSync(path.join(ROOT, "examples/free-welcome-starter.json"), "utf8"));
  const evalStarter = evaluateShotPlan(starter);
  assert.equal(evalStarter.valid, true);
  assert.equal(evalStarter.summary.totalCredits, 90);
  assert.equal(evalStarter.summary.remainingCredits, 10);
  assert.equal(evalStarter.summary.fitsWelcome100, true);
  assert.equal(evalStarter.summary.recommendedPlan.id, "free");

  const deficit = evaluateShotPlan({
    projectName: "Over Budget Test",
    budgetCredits: 50,
    shots: [
      {
        model: "magi-2",
        scene: "first-last-frame",
        duration: 5,
        resolution: "1080p",
        aspectRatio: "16:9",
        prompt: "Camera pushes from vertical poster to wide desk scene smoothly.",
        startFrame: { width: 720, height: 1280, format: "png", sizeMb: 1.2 },
        endFrame: { width: 1920, height: 1080, format: "png", sizeMb: 1.5 },
      },
    ],
  });
  assert.equal(deficit.valid, true);
  assert.equal(deficit.summary.totalCredits, 115);
  assert.equal(deficit.summary.remainingCredits, -65);
  assert.equal(deficit.summary.budgetStatus, "over-budget");
  assert.equal(deficit.summary.recommendedPlan.id, "credits-100");
  assert.equal(deficit.warnings.length, 1);
  assert.match(deficit.warnings[0], /aspect ratios differ/);
});

test("compareShotPlans verifies signed delta (planA - planB) for negative delta and exact tie", () => {
  const planA = JSON.parse(fs.readFileSync(path.join(ROOT, "examples/cloud-product-reel.json"), "utf8"));
  const planB = JSON.parse(fs.readFileSync(path.join(ROOT, "examples/budget-plan-b.json"), "utf8"));
  const neg = compareShotPlans(planA, planB);
  assert.equal(neg.valid, true);
  assert.equal(neg.deltaOrder, "planA - planB");
  assert.equal(neg.planA.summary.totalCredits, 160);
  assert.equal(neg.planB.summary.totalCredits, 388);
  assert.equal(neg.comparison.creditsDelta, -228);
  assert.equal(neg.comparison.verdict, "plan-a-cheaper");
  assert.equal(neg.comparison.isTie, false);

  // Tie case: two different shot compositions totaling 80 credits each
  const tieA = {
    projectName: "Tie A (2x 5s T2V)",
    shots: [
      { model: "minimax-h3-standard", scene: "text-to-video", duration: 5, prompt: "First 5s ocean sunrise pan with soft wave sound." },
      { model: "minimax-h3-standard", scene: "text-to-video", duration: 5, prompt: "Second 5s mountain mist reveal with light wind." },
    ],
  };
  const tieB = {
    projectName: "Tie B (1x 10s T2V)",
    shots: [
      { model: "minimax-h3-standard", scene: "text-to-video", duration: 10, prompt: "Single continuous 10s ocean sunrise tracking shot." },
    ],
  };
  const tie = compareShotPlans(tieA, tieB);
  assert.equal(tie.valid, true);
  assert.equal(tie.comparison.creditsDelta, 0);
  assert.equal(tie.comparison.isTie, true);
  assert.equal(tie.comparison.verdict, "tie");
  assert.equal(tie.comparison.shotsDelta, 1);

  const csv = formatComparisonCsv(neg);
  assert.match(csv, /total_credits,160,388,-228,plan-a-cheaper/);
});

test("invalid inputs and unknown keys are rejected deterministically", () => {
  const bad = evaluateShotPlan({
    budgetCredits: -5,
    shots: [
      {
        model: "unknown-model",
        scene: "text-to-video",
        duration: 7,
        prompt: "short",
        extraField: true,
      },
    ],
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.some((e) => e.includes("budgetCredits")));
  assert.ok(bad.errors.some((e) => e.includes('unsupported field "extraField"')));
  assert.ok(bad.errors.some((e) => e.includes("at least 8 characters")));
});

test("CLI supports file, --stdin, --compare, CSV/Markdown output, and exit codes 0/1/2", () => {
  const okCsv = runCli(["examples/cloud-product-reel.json", "--format", "csv"]);
  assert.equal(okCsv.status, 0);
  assert.match(okCsv.stdout, /shot_id,title,model,tier,scene,duration_s/);
  assert.match(okCsv.stdout, /hero-veo,Studio Product Reveal \(Veo 3\.1\),veo3\.1-fast,cloud,text-to-video,8,1080p,16:9,40/);
  assert.match(okCsv.stdout, /TOTAL,Cloud Product Launch Reel \(Plan A\),standard:0;cloud:160,purchased,within-budget,18,,,160,320,160,recommended:credits-100/);

  const starterJson = fs.readFileSync(path.join(ROOT, "examples/free-welcome-starter.json"), "utf8");
  const okStdin = runCli(["--stdin", "--format", "markdown"], starterJson);
  assert.equal(okStdin.status, 0);
  assert.match(okStdin.stdout, /# Free Welcome Starter \(2 Standard Clips\)/);
  assert.match(okStdin.stdout, /\*\*Total estimated credits:\*\* 90/);

  const okCompare = runCli(["--compare", "examples/cloud-product-reel.json", "examples/budget-plan-b.json", "--format", "csv"]);
  assert.equal(okCompare.status, 0);
  assert.match(okCompare.stdout, /total_credits,160,388,-228,plan-a-cheaper/);

  const badValidation = runCli(["--stdin"], JSON.stringify({ shots: [{ model: "magi-2", scene: "image-to-video", duration: 5, prompt: "Valid prompt length here." }] }));
  assert.equal(badValidation.status, 1);

  const badJson = runCli(["--stdin"], "{not-valid-json");
  assert.equal(badJson.status, 2);

  const missingFile = runCli(["does-not-exist.json"]);
  assert.equal(missingFile.status, 2);
});

test("formatPlanCsv and formatPlanMarkdown throw cleanly on invalid evaluation", () => {
  assert.throws(() => formatPlanCsv({ valid: false }), /Cannot export CSV/);
  assert.throws(() => formatPlanMarkdown({ valid: false }), /Cannot export Markdown/);
});
