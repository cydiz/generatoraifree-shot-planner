// Offline AI Video Shot & Credit Planner core engine (MIT License).
// Pure ES module with zero runtime dependencies and zero network calls.
// Offline preflight & estimation helper only: does NOT invoke any generation API or model weights.

export const TOOL_VERSION = "1.0.0";
export const PRODUCT_URL = "https://generatoraifree.com";
export const PRICING_URL = "https://generatoraifree.com/pricing";
export const WHOLESALE_MICROS_PER_CREDIT = 3500;
export const MIN_FRAME_SHORT_EDGE_PX = 320;
export const MAX_FRAME_SIZE_MB = 10;
export const MAX_ASPECT_DIFF_RATIO = 0.15;
export const ALLOWED_IMAGE_FORMATS = Object.freeze(["png", "jpg", "jpeg", "webp"]);
export const ALLOWED_ASPECT_RATIOS = Object.freeze(["16:9", "9:16", "1:1", "4:3", "3:4"]);

export const MODELS = Object.freeze({
  "minimax-h3-standard": Object.freeze({
    id: "minimax-h3-standard",
    label: "MiniMax H3 Standard (Hosted)",
    tier: "standard",
    freeCreditEligible: true,
    scenes: Object.freeze(["text-to-video", "image-to-video", "first-last-frame"]),
    durations: Object.freeze([5, 10, 15]),
    resolutions: Object.freeze(["native"]),
    defaultResolution: "native",
    defaultDuration: 5,
    maxPromptLength: 2000,
    includesAudio: true,
    base5sByScene: Object.freeze({
      "text-to-video": 40,
      "image-to-video": 50,
      "first-last-frame": 50,
    }),
  }),
  "magi-2": Object.freeze({
    id: "magi-2",
    label: "MAGI-2 (1080p Audio)",
    tier: "cloud",
    freeCreditEligible: false,
    scenes: Object.freeze(["text-to-video", "image-to-video", "first-last-frame", "omni-reference"]),
    durations: Object.freeze(Array.from({ length: 27 }, (_, i) => i + 4)), // 4..30s
    resolutions: Object.freeze(["1080p"]),
    defaultResolution: "1080p",
    defaultDuration: 5,
    maxPromptLength: 15000,
    includesAudio: true,
    rateMicrosPerSec: Object.freeze({ "1080p": 80000 }),
  }),
  "veo3.1-fast": Object.freeze({
    id: "veo3.1-fast",
    label: "Veo 3.1",
    tier: "cloud",
    freeCreditEligible: false,
    scenes: Object.freeze(["text-to-video", "image-to-video", "first-last-frame"]),
    durations: Object.freeze([8]),
    resolutions: Object.freeze(["720p", "1080p", "4k"]),
    defaultResolution: "720p",
    defaultDuration: 8,
    maxPromptLength: 2000,
    includesAudio: true,
    fixedRateMicros: Object.freeze({
      "720p": Object.freeze({ 8: 140000 }),
      "1080p": Object.freeze({ 8: 140000 }),
      "4k": Object.freeze({ 8: 640000 }),
    }),
    overridePerSec: Object.freeze({ "720p": 5, "1080p": 5 }),
  }),
  "kling-v4": Object.freeze({
    id: "kling-v4",
    label: "Kling 4.0",
    tier: "cloud",
    freeCreditEligible: false,
    scenes: Object.freeze(["text-to-video", "image-to-video", "first-last-frame"]),
    durations: Object.freeze(Array.from({ length: 13 }, (_, i) => i + 3)), // 3..15s
    resolutions: Object.freeze(["720p", "1080p"]),
    defaultResolution: "720p",
    defaultDuration: 5,
    maxPromptLength: 2500,
    includesAudio: true,
    rateMicrosPerSec: Object.freeze({ "720p": 140000, "1080p": 210000 }),
  }),
  "seedance-2.5": Object.freeze({
    id: "seedance-2.5",
    label: "Seedance 2.5",
    tier: "cloud",
    freeCreditEligible: false,
    scenes: Object.freeze(["text-to-video", "image-to-video", "first-last-frame"]),
    durations: Object.freeze(Array.from({ length: 12 }, (_, i) => i + 4)), // 4..15s
    resolutions: Object.freeze(["480p", "720p", "1080p", "4k"]),
    defaultResolution: "720p",
    defaultDuration: 5,
    maxPromptLength: 2500,
    includesAudio: true,
    rateMicrosPerSec: Object.freeze({
      "480p": 96080,
      "720p": 216000,
      "1080p": 534600,
      "4k": 860880,
    }),
  }),
  "wan3.0-video": Object.freeze({
    id: "wan3.0-video",
    label: "Wan 3.0 Video",
    tier: "cloud",
    freeCreditEligible: false,
    scenes: Object.freeze(["text-to-video", "image-to-video", "first-last-frame"]),
    durations: Object.freeze(Array.from({ length: 13 }, (_, i) => i + 3)), // 3..15s
    resolutions: Object.freeze(["480p", "720p", "1080p"]),
    defaultResolution: "1080p",
    defaultDuration: 5,
    maxPromptLength: 2000,
    includesAudio: true,
    rateMicrosPerSec: Object.freeze({
      "480p": 32880,
      "720p": 65750,
      "1080p": 131500,
    }),
  }),
  "muse-video-ext": Object.freeze({
    id: "muse-video-ext",
    label: "Muse Video (Budget Cloud)",
    tier: "cloud",
    freeCreditEligible: false,
    scenes: Object.freeze(["text-to-video", "image-to-video"]),
    durations: Object.freeze(Array.from({ length: 8 }, (_, i) => i + 3)), // 3..10s
    resolutions: Object.freeze(["720p"]),
    defaultResolution: "720p",
    defaultDuration: 5,
    maxPromptLength: 2000,
    includesAudio: false,
    rateMicrosPerSec: Object.freeze({ "720p": 2350 }),
  }),
});

export const PLANS = Object.freeze([
  Object.freeze({ id: "free", label: "Free Welcome Grant", billing: "free", usd: 0, credits: 100, cloudEligible: false, watermarkFree: false, storageDays: 7, concurrency: 1 }),
  Object.freeze({ id: "credits-100", label: "Trial Pack (320 Permanent Credits)", billing: "one-time", usd: 3.99, credits: 320, cloudEligible: true, watermarkFree: true, storageDays: 30, concurrency: 1 }),
  Object.freeze({ id: "credits-1000", label: "1,000 Credits Pack", billing: "one-time", usd: 10.0, credits: 1000, cloudEligible: true, watermarkFree: true, storageDays: 30, concurrency: 1 }),
  Object.freeze({ id: "sub-lite-month", label: "Lite Monthly", billing: "month", usd: 10.0, credits: 1200, cloudEligible: true, watermarkFree: true, storageDays: 30, concurrency: 1 }),
  Object.freeze({ id: "credits-3000", label: "2,200 Credits Pack", billing: "one-time", usd: 20.0, credits: 2200, cloudEligible: true, watermarkFree: true, storageDays: 30, concurrency: 1 }),
  Object.freeze({ id: "sub-plus-month", label: "Plus Monthly", billing: "month", usd: 20.0, credits: 2800, cloudEligible: true, watermarkFree: true, storageDays: 90, concurrency: 1 }),
  Object.freeze({ id: "credits-4000", label: "4,800 Credits Pack", billing: "one-time", usd: 40.0, credits: 4800, cloudEligible: true, watermarkFree: true, storageDays: 30, concurrency: 1 }),
  Object.freeze({ id: "sub-pro-month", label: "Pro Monthly", billing: "month", usd: 40.0, credits: 6000, cloudEligible: true, watermarkFree: true, storageDays: 180, concurrency: 2 }),
  Object.freeze({ id: "credits-8000", label: "11,000 Credits Pack", billing: "one-time", usd: 80.0, credits: 11000, cloudEligible: true, watermarkFree: true, storageDays: 30, concurrency: 1 }),
  Object.freeze({ id: "sub-max-month", label: "Max Monthly", billing: "month", usd: 80.0, credits: 13000, cloudEligible: true, watermarkFree: true, storageDays: 365, concurrency: 4 }),
  Object.freeze({ id: "sub-lite-year", label: "Lite Annual", billing: "year", usd: 96.0, credits: 14400, cloudEligible: true, watermarkFree: true, storageDays: 30, concurrency: 1 }),
  Object.freeze({ id: "sub-plus-year", label: "Plus Annual", billing: "year", usd: 180.0, credits: 33600, cloudEligible: true, watermarkFree: true, storageDays: 90, concurrency: 1 }),
  Object.freeze({ id: "sub-pro-year", label: "Pro Annual", billing: "year", usd: 360.0, credits: 72000, cloudEligible: true, watermarkFree: true, storageDays: 180, concurrency: 2 }),
  Object.freeze({ id: "sub-max-year", label: "Max Annual", billing: "year", usd: 768.0, credits: 156000, cloudEligible: true, watermarkFree: true, storageDays: 365, concurrency: 4 }),
]);

export function quoteShotCredits({ model, scene, duration, resolution }) {
  const spec = MODELS[model];
  if (!spec) return null;
  if (!spec.scenes.includes(scene)) return null;
  const dur = Number(duration);
  if (!Number.isInteger(dur) || !spec.durations.includes(dur)) return null;
  const normRes = String(resolution || spec.defaultResolution).toLowerCase();
  if (!spec.resolutions.includes(normRes)) return null;

  if (spec.tier === "standard") {
    const base = spec.base5sByScene[scene];
    const mult = dur === 15 ? 3 : dur === 10 ? 2 : 1;
    return base * mult;
  }

  const override = spec.overridePerSec?.[normRes];
  if (Number.isFinite(override)) {
    return Math.max(dur, Math.ceil(override * dur));
  }
  const fixed = spec.fixedRateMicros?.[normRes]?.[dur];
  const micros = Number.isFinite(fixed)
    ? fixed
    : (spec.rateMicrosPerSec?.[normRes] ?? 0) * dur;
  return Math.max(dur, Math.ceil(micros / WHOLESALE_MICROS_PER_CREDIT));
}

export function validateReferenceFrame(frame, label) {
  const errors = [];
  if (!frame || typeof frame !== "object" || Array.isArray(frame)) {
    errors.push(`${label} metadata object is required (width, height, format, sizeMb).`);
    return { valid: false, errors, shortEdge: null, aspectRatio: null };
  }
  const width = Number(frame.width);
  const height = Number(frame.height);
  const sizeMb = Number(frame.sizeMb);
  const format = String(frame.format || "").trim().toLowerCase();

  if (!Number.isInteger(width) || width <= 0) {
    errors.push(`${label}.width must be a positive integer in pixels.`);
  }
  if (!Number.isInteger(height) || height <= 0) {
    errors.push(`${label}.height must be a positive integer in pixels.`);
  }
  const shortEdge =
    Number.isInteger(width) && width > 0 && Number.isInteger(height) && height > 0
      ? Math.min(width, height)
      : null;
  if (shortEdge !== null && shortEdge < MIN_FRAME_SHORT_EDGE_PX) {
    errors.push(
      `${label} short edge is ${shortEdge}px, below minimum ${MIN_FRAME_SHORT_EDGE_PX}px.`,
    );
  }
  if (!Number.isFinite(sizeMb) || sizeMb <= 0) {
    errors.push(`${label}.sizeMb must be a positive number.`);
  } else if (sizeMb > MAX_FRAME_SIZE_MB) {
    errors.push(`${label} size ${sizeMb} MB exceeds maximum ${MAX_FRAME_SIZE_MB} MB.`);
  }
  if (!ALLOWED_IMAGE_FORMATS.includes(format)) {
    errors.push(
      `${label}.format "${format || "(empty)"}" must be one of: ${ALLOWED_IMAGE_FORMATS.join(", ")}.`,
    );
  }
  const aspectRatio =
    Number.isInteger(width) && width > 0 && Number.isInteger(height) && height > 0
      ? Number((width / height).toFixed(4))
      : null;
  return { valid: errors.length === 0, errors, shortEdge, aspectRatio };
}

export function validateShot(shot, index = 0) {
  const prefix = `shots[${index}]`;
  const errors = [];
  const warnings = [];

  if (!shot || typeof shot !== "object" || Array.isArray(shot)) {
    return { valid: false, errors: [`${prefix} must be an object.`], warnings, normalized: null };
  }

  const allowedKeys = new Set([
    "id",
    "title",
    "model",
    "scene",
    "duration",
    "resolution",
    "aspectRatio",
    "prompt",
    "startFrame",
    "endFrame",
    "audio",
  ]);
  for (const key of Object.keys(shot)) {
    if (!allowedKeys.has(key)) {
      errors.push(`${prefix} contains unsupported field "${key}".`);
    }
  }

  const id = String(shot.id || `shot-${index + 1}`).trim();
  const title = String(shot.title || id).trim();
  const modelId = String(shot.model || "").trim();
  const spec = MODELS[modelId];
  if (!spec) {
    errors.push(
      `${prefix}.model "${modelId || "(empty)"}" is unsupported. Choose one of: ${Object.keys(MODELS).join(", ")}.`,
    );
  }

  const scene = String(shot.scene || "").trim();
  if (spec && !spec.scenes.includes(scene)) {
    errors.push(
      `${prefix}.scene "${scene || "(empty)"}" is not supported by ${spec.id} (allowed: ${spec.scenes.join(", ")}).`,
    );
  }

  const duration = Number(shot.duration);
  if (!Number.isInteger(duration) || (spec && !spec.durations.includes(duration))) {
    const allowedText = spec
      ? spec.durations.length > 5
        ? `${spec.durations[0]}..${spec.durations[spec.durations.length - 1]}s`
        : spec.durations.join(", ") + "s"
      : "valid integer";
    errors.push(`${prefix}.duration "${shot.duration}" is invalid for ${modelId || "model"} (allowed: ${allowedText}).`);
  }

  const resolution = String(shot.resolution ?? spec?.defaultResolution ?? "").trim().toLowerCase();
  if (spec && !spec.resolutions.includes(resolution)) {
    errors.push(
      `${prefix}.resolution "${resolution || "(empty)"}" is invalid for ${spec.id} (allowed: ${spec.resolutions.join(", ")}).`,
    );
  }

  const aspectRatio = String(shot.aspectRatio || "16:9").trim();
  if (!ALLOWED_ASPECT_RATIOS.includes(aspectRatio)) {
    errors.push(
      `${prefix}.aspectRatio "${aspectRatio}" must be one of: ${ALLOWED_ASPECT_RATIOS.join(", ")}.`,
    );
  }

  const prompt = typeof shot.prompt === "string" ? shot.prompt.trim() : "";
  if (prompt.length < 8) {
    errors.push(`${prefix}.prompt must be at least 8 characters.`);
  } else if (spec && prompt.length > spec.maxPromptLength) {
    errors.push(
      `${prefix}.prompt length (${prompt.length}) exceeds ${spec.id} max (${spec.maxPromptLength}).`,
    );
  }

  let startCheck = null;
  let endCheck = null;
  if (scene === "image-to-video" || scene === "first-last-frame") {
    startCheck = validateReferenceFrame(shot.startFrame, `${prefix}.startFrame`);
    errors.push(...startCheck.errors);
  }
  if (scene === "first-last-frame") {
    endCheck = validateReferenceFrame(shot.endFrame, `${prefix}.endFrame`);
    errors.push(...endCheck.errors);
    if (startCheck?.aspectRatio && endCheck?.aspectRatio) {
      const diff =
        Math.abs(startCheck.aspectRatio - endCheck.aspectRatio) /
        Math.max(startCheck.aspectRatio, endCheck.aspectRatio);
      if (diff > MAX_ASPECT_DIFF_RATIO) {
        warnings.push(
          `${prefix} startFrame (${startCheck.aspectRatio}) and endFrame (${endCheck.aspectRatio}) aspect ratios differ by ${(diff * 100).toFixed(1)}% (>15%); crop frames to match before uploading.`,
        );
      }
    }
  }

  const credits =
    errors.length === 0
      ? quoteShotCredits({ model: modelId, scene, duration, resolution })
      : null;
  if (errors.length === 0 && credits === null) {
    errors.push(`${prefix} could not calculate credit quote.`);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    normalized:
      errors.length === 0
        ? {
            id,
            title,
            model: modelId,
            modelLabel: spec.label,
            tier: spec.tier,
            freeCreditEligible: spec.freeCreditEligible,
            scene,
            duration,
            resolution,
            aspectRatio,
            prompt,
            credits,
            includesAudio: spec.includesAudio,
            startFrame: startCheck
              ? {
                  width: Number(shot.startFrame.width),
                  height: Number(shot.startFrame.height),
                  shortEdge: startCheck.shortEdge,
                  format: String(shot.startFrame.format).toLowerCase(),
                  sizeMb: Number(shot.startFrame.sizeMb),
                }
              : null,
            endFrame: endCheck
              ? {
                  width: Number(shot.endFrame.width),
                  height: Number(shot.endFrame.height),
                  shortEdge: endCheck.shortEdge,
                  format: String(shot.endFrame.format).toLowerCase(),
                  sizeMb: Number(shot.endFrame.sizeMb),
                }
              : null,
          }
        : null,
  };
}

export function recommendPlan({ totalCredits, cloudCredits, requireWatermarkFree = false }) {
  if (totalCredits === 0) {
    return PLANS[0];
  }
  const needsPaid = cloudCredits > 0 || requireWatermarkFree || totalCredits > 100;
  for (const plan of PLANS) {
    if (needsPaid && !plan.cloudEligible) continue;
    if (requireWatermarkFree && !plan.watermarkFree) continue;
    if (plan.credits >= totalCredits) return plan;
  }
  return PLANS[PLANS.length - 1];
}

export function evaluateShotPlan(input) {
  const errors = [];
  const warnings = [];
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { valid: false, errors: ["Plan must be a JSON object."], warnings, summary: null, shots: [] };
  }

  const projectName = String(input.projectName || "Untitled AI Video Project").trim();
  const budgetCredits =
    input.budgetCredits === undefined || input.budgetCredits === null
      ? null
      : Number(input.budgetCredits);
  if (budgetCredits !== null && (!Number.isInteger(budgetCredits) || budgetCredits < 0)) {
    errors.push("budgetCredits must be a non-negative integer when provided.");
  }

  const requireWatermarkFree = Boolean(input.requireWatermarkFree);
  if (!Array.isArray(input.shots)) {
    errors.push("shots must be an array.");
    return { valid: false, errors, warnings, summary: null, shots: [] };
  }

  const normalizedShots = [];
  input.shots.forEach((shot, i) => {
    const res = validateShot(shot, i);
    errors.push(...res.errors);
    warnings.push(...res.warnings);
    if (res.normalized) normalizedShots.push(res.normalized);
  });

  if (errors.length > 0) {
    return { valid: false, errors, warnings, summary: null, shots: [] };
  }

  const totalShots = normalizedShots.length;
  const totalSeconds = normalizedShots.reduce((acc, s) => acc + s.duration, 0);
  const standardCredits = normalizedShots
    .filter((s) => s.tier === "standard")
    .reduce((acc, s) => acc + s.credits, 0);
  const cloudCredits = normalizedShots
    .filter((s) => s.tier === "cloud")
    .reduce((acc, s) => acc + s.credits, 0);
  const totalCredits = standardCredits + cloudCredits;
  const remainingCredits = budgetCredits === null ? null : budgetCredits - totalCredits;
  const budgetStatus =
    remainingCredits === null
      ? "no-budget-set"
      : remainingCredits > 0
        ? "within-budget"
        : remainingCredits === 0
          ? "exact-budget"
          : "over-budget";
  const recommended = recommendPlan({
    totalCredits,
    cloudCredits,
    requireWatermarkFree,
  });

  return {
    valid: true,
    errors: [],
    warnings,
    projectName,
    disclaimer:
      "Offline preflight and credit estimate only. Does not generate media, verify visual quality, or check live account balances.",
    summary: {
      totalShots,
      totalSeconds,
      standardCredits,
      cloudCredits,
      totalCredits,
      budgetCredits,
      remainingCredits,
      budgetStatus,
      fitsWelcome100: cloudCredits === 0 && totalCredits <= 100 && !requireWatermarkFree,
      requiresPurchasedCredits: cloudCredits > 0 || requireWatermarkFree || totalCredits > 100,
      recommendedPlan: recommended,
    },
    shots: normalizedShots,
  };
}

/**
 * Compare Plan A minus Plan B (signed delta = planA - planB).
 * Explicitly preserves ties when credit totals are equal.
 */
export function compareShotPlans(planAInput, planBInput) {
  const evalA = evaluateShotPlan(planAInput);
  const evalB = evaluateShotPlan(planBInput);
  const errors = [];
  if (!evalA.valid) errors.push(...evalA.errors.map((e) => `planA: ${e}`));
  if (!evalB.valid) errors.push(...evalB.errors.map((e) => `planB: ${e}`));
  if (errors.length > 0) {
    return { valid: false, errors, comparison: null };
  }

  const creditsDelta = evalA.summary.totalCredits - evalB.summary.totalCredits;
  const secondsDelta = evalA.summary.totalSeconds - evalB.summary.totalSeconds;
  const shotsDelta = evalA.summary.totalShots - evalB.summary.totalShots;
  const cloudDelta = evalA.summary.cloudCredits - evalB.summary.cloudCredits;

  let verdict = "tie";
  if (creditsDelta < 0) verdict = "plan-a-cheaper";
  else if (creditsDelta > 0) verdict = "plan-b-cheaper";

  return {
    valid: true,
    errors: [],
    deltaOrder: "planA - planB",
    planA: evalA,
    planB: evalB,
    comparison: {
      verdict,
      isTie: creditsDelta === 0,
      creditsDelta,
      secondsDelta,
      shotsDelta,
      cloudCreditsDelta: cloudDelta,
    },
  };
}

function escapeCsv(value) {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function formatPlanCsv(evaluation) {
  if (!evaluation?.valid) {
    throw new Error("Cannot export CSV for an invalid shot plan.");
  }
  const header = [
    "shot_id",
    "title",
    "model",
    "tier",
    "scene",
    "duration_s",
    "resolution",
    "aspect_ratio",
    "credits",
    "start_short_edge_px",
    "end_short_edge_px",
    "prompt",
  ];
  const rows = evaluation.shots.map((s) =>
    [
      s.id,
      s.title,
      s.model,
      s.tier,
      s.scene,
      s.duration,
      s.resolution,
      s.aspectRatio,
      s.credits,
      s.startFrame ? s.startFrame.shortEdge : "",
      s.endFrame ? s.endFrame.shortEdge : "",
      s.prompt,
    ]
      .map(escapeCsv)
      .join(","),
  );
  rows.push(
    [
      "TOTAL",
      evaluation.projectName,
      `standard:${evaluation.summary.standardCredits};cloud:${evaluation.summary.cloudCredits}`,
      evaluation.summary.requiresPurchasedCredits ? "purchased" : "free-eligible",
      evaluation.summary.budgetStatus,
      evaluation.summary.totalSeconds,
      "",
      "",
      evaluation.summary.totalCredits,
      evaluation.summary.budgetCredits ?? "",
      evaluation.summary.remainingCredits ?? "",
      `recommended:${evaluation.summary.recommendedPlan.id}`,
    ]
      .map(escapeCsv)
      .join(","),
  );
  return [header.join(","), ...rows].join("\n") + "\n";
}

export function formatComparisonCsv(result) {
  if (!result?.valid) {
    throw new Error("Cannot export comparison CSV for invalid plans.");
  }
  const header = ["metric", "plan_a", "plan_b", "delta_a_minus_b", "verdict"];
  const rows = [
    [
      "total_credits",
      result.planA.summary.totalCredits,
      result.planB.summary.totalCredits,
      result.comparison.creditsDelta,
      result.comparison.verdict,
    ],
    [
      "standard_credits",
      result.planA.summary.standardCredits,
      result.planB.summary.standardCredits,
      result.planA.summary.standardCredits - result.planB.summary.standardCredits,
      "",
    ],
    [
      "cloud_credits",
      result.planA.summary.cloudCredits,
      result.planB.summary.cloudCredits,
      result.comparison.cloudCreditsDelta,
      "",
    ],
    [
      "total_seconds",
      result.planA.summary.totalSeconds,
      result.planB.summary.totalSeconds,
      result.comparison.secondsDelta,
      "",
    ],
    [
      "total_shots",
      result.planA.summary.totalShots,
      result.planB.summary.totalShots,
      result.comparison.shotsDelta,
      "",
    ],
  ];
  return [header.join(","), ...rows.map((r) => r.map(escapeCsv).join(","))].join("\n") + "\n";
}

export function formatPlanMarkdown(evaluation) {
  if (!evaluation?.valid) {
    throw new Error("Cannot export Markdown for an invalid shot plan.");
  }
  const s = evaluation.summary;
  const lines = [
    `# ${evaluation.projectName} — AI Video Production Brief`,
    "",
    "> Offline preflight & credit estimate generated by `generatoraifree-shot-planner` (v1.0.0). Does not invoke generation APIs or guarantee rendered video quality.",
    "",
    "## Budget Summary",
    "",
    `- **Shots:** ${s.totalShots} (${s.totalSeconds}s total)`,
    `- **Standard credits (free-eligible):** ${s.standardCredits}`,
    `- **Paid Cloud credits (purchased only):** ${s.cloudCredits}`,
    `- **Total estimated credits:** ${s.totalCredits}`,
    `- **Budget balance:** ${s.budgetCredits === null ? "Not set" : `${s.budgetCredits} credits (remaining: ${s.remainingCredits}, status: ${s.budgetStatus})`}`,
    `- **Fits 100 welcome credits (Standard only):** ${s.fitsWelcome100 ? "Yes" : "No"}`,
    `- **Lowest fitting tier:** ${s.recommendedPlan.label} (US$${s.recommendedPlan.usd.toFixed(2)}, ${s.recommendedPlan.credits} credits, ${s.recommendedPlan.storageDays}-day cloud storage, watermark-free: ${s.recommendedPlan.watermarkFree ? "Yes" : "No"})`,
    "",
    "## Shot List",
    "",
    "| # | Shot | Model | Mode | Duration | Resolution | Ratio | Credits |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
  ];
  evaluation.shots.forEach((shot, i) => {
    lines.push(
      `| ${i + 1} | ${shot.title} | ${shot.modelLabel} | ${shot.scene} | ${shot.duration}s | ${shot.resolution} | ${shot.aspectRatio} | ${shot.credits} |`,
    );
  });
  if (evaluation.warnings.length > 0) {
    lines.push("", "## Warnings", "");
    evaluation.warnings.forEach((w) => lines.push(`- ${w}`));
  }
  lines.push(
    "",
    "## Ready-to-Paste Prompts",
    "",
    ...evaluation.shots.flatMap((shot, i) => [
      `### ${i + 1}. ${shot.title} (${shot.model} · ${shot.scene} · ${shot.duration}s)`,
      "",
      shot.prompt,
      "",
    ]),
    `Run online at [Generator AI Free](${PRODUCT_URL}) · [Pricing](${PRICING_URL})`,
    "",
  );
  return lines.join("\n");
}
