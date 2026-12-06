import {
  MIN_FRAME_SHORT_EDGE_PX,
  compareShotPlans,
  evaluateShotPlan,
  formatComparisonCsv,
  formatPlanCsv,
  formatPlanMarkdown,
  validateReferenceFrame,
} from "./core.js";

const PRESETS = {
  free: {
    projectName: "Free Welcome Starter (2 Standard Clips)",
    budgetCredits: 100,
    requireWatermarkFree: false,
    shots: [
      {
        id: "intro-t2v",
        title: "Coffee Pour Opening Shot",
        model: "minimax-h3-standard",
        scene: "text-to-video",
        duration: 5,
        resolution: "native",
        aspectRatio: "16:9",
        prompt: "Warm morning sunlight through a cafe window as dark espresso pours slowly into a ceramic cup, gentle steam rising, slow 5-second dolly-in with natural pouring audio.",
      },
      {
        id: "product-i2v",
        title: "Packaging Hero Slow Orbit",
        model: "minimax-h3-standard",
        scene: "image-to-video",
        duration: 5,
        resolution: "native",
        aspectRatio: "16:9",
        prompt: "Slow clockwise camera orbit around the matte coffee bag on a walnut table, soft rim light shimmer across the label, keep logo geometry steady.",
        startFrame: { width: 1280, height: 720, format: "png", sizeMb: 1.8 },
      },
    ],
  },
  cloud: {
    projectName: "Cloud Product Launch Reel (Plan A)",
    budgetCredits: 320,
    requireWatermarkFree: true,
    shots: [
      {
        id: "hero-veo",
        title: "Studio Product Reveal (Veo 3.1)",
        model: "veo3.1-fast",
        scene: "text-to-video",
        duration: 8,
        resolution: "1080p",
        aspectRatio: "16:9",
        prompt: "Sleek matte-black wireless headphones resting on brushed slate, soft key light sweeping left to right, shallow depth of field, subtle studio room tone.",
      },
      {
        id: "transition-magi2",
        title: "Desk to Street Transition (MAGI-2 FLF)",
        model: "magi-2",
        scene: "first-last-frame",
        duration: 5,
        resolution: "1080p",
        aspectRatio: "16:9",
        prompt: "Smooth continuous camera push from the headphones on an oak desk seamlessly morphing into a twilight city crosswalk as ambient street audio swells cleanly.",
        startFrame: { width: 1920, height: 1080, format: "jpg", sizeMb: 2.4 },
        endFrame: { width: 1920, height: 1080, format: "jpg", sizeMb: 2.1 },
      },
      {
        id: "broll-muse",
        title: "Quick Texture Cutaway (Muse)",
        model: "muse-video-ext",
        scene: "image-to-video",
        duration: 5,
        resolution: "720p",
        aspectRatio: "16:9",
        prompt: "Gentle macro pan across acoustic mesh fabric with subtle dust motes catching warm rim light.",
        startFrame: { width: 640, height: 320, format: "webp", sizeMb: 0.6 },
      },
    ],
  },
  over: {
    projectName: "Over-Budget FLF Draft",
    budgetCredits: 50,
    requireWatermarkFree: true,
    shots: [
      {
        id: "flf-over",
        title: "MAGI-2 5s Transition",
        model: "magi-2",
        scene: "first-last-frame",
        duration: 5,
        resolution: "1080p",
        aspectRatio: "16:9",
        prompt: "Continuous forward camera push transitioning from daylight studio to twilight neon alley.",
        startFrame: { width: 720, height: 1280, format: "png", sizeMb: 1.2 },
        endFrame: { width: 1920, height: 1080, format: "png", sizeMb: 1.5 },
      },
    ],
  },
  bad319: {
    projectName: "Too-Small Reference Frame (319px)",
    budgetCredits: 100,
    shots: [
      {
        id: "tiny-i2v",
        title: "Short Edge 319px Check",
        model: "minimax-h3-standard",
        scene: "image-to-video",
        duration: 5,
        resolution: "native",
        aspectRatio: "16:9",
        prompt: "Slow zoom toward the subject on a clean studio backdrop.",
        startFrame: { width: 640, height: 319, format: "png", sizeMb: 0.4 },
      },
    ],
  },
  planB: {
    projectName: "Cloud Product Launch Reel (Plan B — Kling 4.0)",
    budgetCredits: 320,
    requireWatermarkFree: true,
    shots: [
      {
        id: "hero-kling",
        title: "Studio Product Reveal (Kling 4.0 720p)",
        model: "kling-v4",
        scene: "text-to-video",
        duration: 5,
        resolution: "720p",
        aspectRatio: "16:9",
        prompt: "Sleek matte-black wireless headphones resting on brushed slate, soft key light sweeping left to right.",
      },
      {
        id: "broll-wan",
        title: "Ambient Cutaway (Wan 3.0 1080p)",
        model: "wan3.0-video",
        scene: "image-to-video",
        duration: 5,
        resolution: "1080p",
        aspectRatio: "16:9",
        prompt: "Gentle macro pan across acoustic mesh fabric with subtle dust motes catching warm rim light.",
        startFrame: { width: 1280, height: 720, format: "png", sizeMb: 1.2 },
      },
    ],
  },
  tieA: {
    projectName: "Tie Plan A (2x 5s T2V)",
    budgetCredits: 100,
    shots: [
      { id: "a1", title: "Clip 1", model: "minimax-h3-standard", scene: "text-to-video", duration: 5, prompt: "First 5-second sunrise pan over calm ocean waves with soft surf audio." },
      { id: "a2", title: "Clip 2", model: "minimax-h3-standard", scene: "text-to-video", duration: 5, prompt: "Second 5-second alpine mist drift with quiet morning wind." },
    ],
  },
  tieB: {
    projectName: "Tie Plan B (1x 10s T2V)",
    budgetCredits: 100,
    shots: [
      { id: "b1", title: "Single 10s Shot", model: "minimax-h3-standard", scene: "text-to-video", duration: 10, prompt: "Single continuous 10-second sunrise tracking shot over ocean waves." },
    ],
  },
};

const planTextarea = document.getElementById("plan-json");
const planStatus = document.getElementById("plan-status");
const planMetrics = document.getElementById("plan-metrics");
const planWarnings = document.getElementById("plan-warnings");
const planTableBody = document.querySelector("#plan-table tbody");
const dlCsvBtn = document.getElementById("dl-csv");
const dlJsonBtn = document.getElementById("dl-json");
const dlMdBtn = document.getElementById("dl-md");

const imageFileInput = document.getElementById("image-file");
const imageResultEl = document.getElementById("image-result");

const cmpA = document.getElementById("cmp-a");
const cmpB = document.getElementById("cmp-b");
const cmpStatus = document.getElementById("cmp-status");
const cmpMetrics = document.getElementById("cmp-metrics");
const dlCmpCsvBtn = document.getElementById("dl-cmp-csv");
const dlCmpJsonBtn = document.getElementById("dl-cmp-json");

let latestPlanEval = null;
let latestCompareEval = null;
let latestImageReport = null;

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function metricCard(label, val) {
  return `<div class="metric"><div class="metric-label">${esc(label)}</div><div class="metric-val">${esc(val)}</div></div>`;
}

function renderPlan() {
  latestPlanEval = null;
  const raw = planTextarea.value.trim();
  if (!raw) {
    planStatus.className = "status-box status-err";
    planStatus.textContent = "Enter a shot plan JSON or load a preset.";
    planMetrics.innerHTML = "";
    planWarnings.innerHTML = "";
    planTableBody.innerHTML = "";
    dlCsvBtn.disabled = true;
    dlJsonBtn.disabled = true;
    dlMdBtn.disabled = true;
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    planStatus.className = "status-box status-err";
    planStatus.textContent = `JSON parse error: ${err.message}`;
    planMetrics.innerHTML = "";
    planWarnings.innerHTML = "";
    planTableBody.innerHTML = "";
    dlCsvBtn.disabled = true;
    dlJsonBtn.disabled = true;
    dlMdBtn.disabled = true;
    return;
  }

  const res = evaluateShotPlan(parsed);
  if (!res.valid) {
    planStatus.className = "status-box status-err";
    planStatus.innerHTML = `<strong>Validation failed (${res.errors.length}):</strong><ul>${res.errors.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`;
    planMetrics.innerHTML = "";
    planWarnings.innerHTML = "";
    planTableBody.innerHTML = "";
    dlCsvBtn.disabled = true;
    dlJsonBtn.disabled = true;
    dlMdBtn.disabled = true;
    return;
  }

  latestPlanEval = res;
  const s = res.summary;
  planStatus.className = "status-box status-ok";
  planStatus.textContent = `Valid shot plan (${s.totalShots} shots, ${s.totalSeconds}s). Lowest fitting tier: ${s.recommendedPlan.label} (US$${s.recommendedPlan.usd.toFixed(2)}, ${s.recommendedPlan.storageDays}d cloud storage, watermark-free: ${s.recommendedPlan.watermarkFree ? "Yes" : "No"}).`;

  planMetrics.innerHTML = [
    metricCard("Total Credits", `${s.totalCredits} cr`),
    metricCard("Standard / Cloud", `${s.standardCredits} / ${s.cloudCredits}`),
    metricCard(
      "Budget Remaining",
      s.remainingCredits === null ? "No limit" : `${s.remainingCredits} (${s.budgetStatus})`,
    ),
    metricCard("Fits 100 Welcome?", s.fitsWelcome100 ? "Yes" : "No (Paid)"),
  ].join("");

  planWarnings.innerHTML = res.warnings
    .map((w) => `<div class="warning-item">${esc(w)}</div>`)
    .join("");

  planTableBody.innerHTML = res.shots
    .map(
      (shot) =>
        `<tr><td>${esc(shot.title)}</td><td>${esc(shot.model)}</td><td>${esc(shot.scene)}</td><td>${shot.duration}s</td><td>${shot.credits}</td></tr>`,
    )
    .join("");

  dlCsvBtn.disabled = false;
  dlJsonBtn.disabled = false;
  dlMdBtn.disabled = false;
}

function renderCompare() {
  latestCompareEval = null;
  let parsedA, parsedB;
  try {
    parsedA = JSON.parse(cmpA.value);
    parsedB = JSON.parse(cmpB.value);
  } catch (err) {
    cmpStatus.className = "status-box status-err";
    cmpStatus.textContent = `JSON parse error: ${err.message}`;
    cmpMetrics.innerHTML = "";
    dlCmpCsvBtn.disabled = true;
    dlCmpJsonBtn.disabled = true;
    return;
  }

  const res = compareShotPlans(parsedA, parsedB);
  if (!res.valid) {
    cmpStatus.className = "status-box status-err";
    cmpStatus.innerHTML = `<strong>Comparison failed:</strong><ul>${res.errors.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`;
    cmpMetrics.innerHTML = "";
    dlCmpCsvBtn.disabled = true;
    dlCmpJsonBtn.disabled = true;
    return;
  }

  latestCompareEval = res;
  const c = res.comparison;
  cmpStatus.className = "status-box status-ok";
  cmpStatus.textContent = `Delta order: Plan A - Plan B = ${c.creditsDelta} credits (${c.verdict}${c.isTie ? " — exact tie preserved" : ""}).`;
  cmpMetrics.innerHTML = [
    metricCard("Plan A Credits", `${res.planA.summary.totalCredits} cr`),
    metricCard("Plan B Credits", `${res.planB.summary.totalCredits} cr`),
    metricCard("Delta (A - B)", `${c.creditsDelta} cr`),
    metricCard("Verdict", c.verdict),
  ].join("");
  dlCmpCsvBtn.disabled = false;
  dlCmpJsonBtn.disabled = false;
}

function decodeLocalImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const dims = { width: img.naturalWidth, height: img.naturalHeight };
      URL.revokeObjectURL(url);
      resolve(dims);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not decode image file (corrupted or unsupported image bytes)."));
    };
    img.src = url;
  });
}

imageFileInput.addEventListener("change", async () => {
  latestImageReport = null;
  const file = imageFileInput.files?.[0];
  if (!file) {
    imageResultEl.innerHTML = "";
    return;
  }
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  const sizeMb = Number((file.size / (1024 * 1024)).toFixed(4));
  try {
    const { width, height } = await decodeLocalImage(file);
    const check = validateReferenceFrame({ width, height, format: ext, sizeMb }, "localImage");
    latestImageReport = {
      filename: file.name,
      width,
      height,
      shortEdge: check.shortEdge,
      minShortEdgePx: MIN_FRAME_SHORT_EDGE_PX,
      format: ext,
      sizeBytes: file.size,
      sizeMb,
      valid: check.valid,
      errors: check.errors,
    };
    imageResultEl.className = `image-result status-box ${check.valid ? "status-ok" : "status-err"}`;
    imageResultEl.innerHTML = check.valid
      ? `PASS: ${esc(file.name)} (${width}×${height}px, short edge ${check.shortEdge}px >= ${MIN_FRAME_SHORT_EDGE_PX}px, ${sizeMb} MB, ${esc(ext)}). <button type="button" id="dl-img-json" class="btn-secondary" style="margin-left:8px;">Download Image Report JSON</button>`
      : `FAIL: ${esc(file.name)} (${width}×${height}px, short edge ${check.shortEdge}px). ${esc(check.errors.join(" "))} <button type="button" id="dl-img-json" class="btn-secondary" style="margin-left:8px;">Download Image Report JSON</button>`;
    const imgDlBtn = document.getElementById("dl-img-json");
    if (imgDlBtn) {
      imgDlBtn.addEventListener("click", () => {
        triggerDownload(
          "reference-frame-preflight.json",
          JSON.stringify(latestImageReport, null, 2) + "\n",
          "application/json",
        );
      });
    }
  } catch (err) {
    imageResultEl.className = "image-result status-box status-err";
    imageResultEl.textContent = `FAIL: ${err.message}`;
  }
});

// Tabs
const tabPlan = document.getElementById("tab-plan");
const tabCompare = document.getElementById("tab-compare");
const panelPlan = document.getElementById("panel-plan");
const panelCompare = document.getElementById("panel-compare");

tabPlan.addEventListener("click", () => {
  tabPlan.classList.add("active");
  tabPlan.setAttribute("aria-selected", "true");
  tabCompare.classList.remove("active");
  tabCompare.setAttribute("aria-selected", "false");
  panelPlan.classList.remove("hidden");
  panelCompare.classList.add("hidden");
});

tabCompare.addEventListener("click", () => {
  tabCompare.classList.add("active");
  tabCompare.setAttribute("aria-selected", "true");
  tabPlan.classList.remove("active");
  tabPlan.setAttribute("aria-selected", "false");
  panelCompare.classList.remove("hidden");
  panelPlan.classList.add("hidden");
  renderCompare();
});

// Preset buttons
document.getElementById("preset-free").addEventListener("click", () => {
  planTextarea.value = JSON.stringify(PRESETS.free, null, 2);
  renderPlan();
});
document.getElementById("preset-cloud").addEventListener("click", () => {
  planTextarea.value = JSON.stringify(PRESETS.cloud, null, 2);
  renderPlan();
});
document.getElementById("preset-over").addEventListener("click", () => {
  planTextarea.value = JSON.stringify(PRESETS.over, null, 2);
  renderPlan();
});
document.getElementById("preset-bad").addEventListener("click", () => {
  planTextarea.value = JSON.stringify(PRESETS.bad319, null, 2);
  renderPlan();
});
document.getElementById("btn-clear").addEventListener("click", () => {
  planTextarea.value = "";
  imageFileInput.value = "";
  imageResultEl.innerHTML = "";
  renderPlan();
});

document.getElementById("cmp-preset-neg").addEventListener("click", () => {
  cmpA.value = JSON.stringify(PRESETS.cloud, null, 2);
  cmpB.value = JSON.stringify(PRESETS.planB, null, 2);
  renderCompare();
});
document.getElementById("cmp-preset-tie").addEventListener("click", () => {
  cmpA.value = JSON.stringify(PRESETS.tieA, null, 2);
  cmpB.value = JSON.stringify(PRESETS.tieB, null, 2);
  renderCompare();
});
document.getElementById("cmp-preset-invalid").addEventListener("click", () => {
  cmpA.value = JSON.stringify(PRESETS.cloud, null, 2);
  cmpB.value = JSON.stringify(PRESETS.bad319, null, 2);
  renderCompare();
});

// Download buttons
dlCsvBtn.addEventListener("click", () => {
  if (!latestPlanEval) return;
  triggerDownload("ai-video-shot-plan.csv", formatPlanCsv(latestPlanEval), "text/csv;charset=utf-8");
});
dlJsonBtn.addEventListener("click", () => {
  if (!latestPlanEval) return;
  triggerDownload("ai-video-shot-plan.json", JSON.stringify(latestPlanEval, null, 2) + "\n", "application/json");
});
dlMdBtn.addEventListener("click", () => {
  if (!latestPlanEval) return;
  triggerDownload("ai-video-production-brief.md", formatPlanMarkdown(latestPlanEval), "text/markdown;charset=utf-8");
});

dlCmpCsvBtn.addEventListener("click", () => {
  if (!latestCompareEval) return;
  triggerDownload("ai-video-plan-comparison.csv", formatComparisonCsv(latestCompareEval), "text/csv;charset=utf-8");
});
dlCmpJsonBtn.addEventListener("click", () => {
  if (!latestCompareEval) return;
  triggerDownload("ai-video-plan-comparison.json", JSON.stringify(latestCompareEval, null, 2) + "\n", "application/json");
});

planTextarea.addEventListener("input", renderPlan);
cmpA.addEventListener("input", renderCompare);
cmpB.addEventListener("input", renderCompare);

// Initial render
planTextarea.value = JSON.stringify(PRESETS.cloud, null, 2);
cmpA.value = JSON.stringify(PRESETS.cloud, null, 2);
cmpB.value = JSON.stringify(PRESETS.planB, null, 2);
renderPlan();
renderCompare();
