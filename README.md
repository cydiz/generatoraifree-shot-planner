# AI Video Shot & Credit Planner (`generatoraifree-shot-planner`)

An **offline, zero-dependency** shot-list validator, reference-frame preflight checker, and multi-model credit budget planner designed for creators using [Generator AI Free](https://generatoraifree.com/) (`https://generatoraifree.com`).

> **Important Scope & Offline Disclaimer**
> This repository and tool are an **offline planning and preflight utility only**. It does **not** call any video generation API, does **not** upload images or prompts anywhere, does **not** include model weights, and is **not** an official model SDK. Passing offline metadata validation catches invalid durations, missing reference frames, oversized files, and budget deficits before you submit — it does **not** guarantee rendered visual quality, identity consistency, or live account balances.

## What Is Generator AI Free?

[Generator AI Free](https://generatoraifree.com/) is a browser-based AI video creation platform offering **39 live video models** (**MiniMax H3 Standard** + **38 Paid Cloud models**):

- **No-Login 5s Photo-to-Video Trial (live):** Try 1 free watermarked MiniMax H3 Standard 5s MP4 without signing up or entering a card at [generatoraifree.com/image-to-video](https://generatoraifree.com/image-to-video) (1 trial per browser every 30 days; 24-hour download window; guest clips stay browser-only).
- **Free starter tier (no credit card required):** Eligible new accounts receive **100 welcome credits** (valid 30 days — enough for two 5-second MiniMax H3 Standard videos) plus **+5 daily check-in credits** (7-day rolling validity).
- **MiniMax H3 Standard (free-credit eligible, 24 fps MP4 with native audio):**
  - Text to Video: `40 / 80 / 120` credits for `5s / 10s / 15s`
  - Image to Video & First-and-Last-Frame: `50 / 100 / 150` credits for `5s / 10s / 15s`
- **38 Paid Cloud video models (39 live models total, purchased credits only):** [HappyWan 2–45s](https://generatoraifree.com/happywan), Native MAGI-2 (4–30s 1080p audio), Veo 3.1 (8s), Kling 4.0, Seedance 2.5, Wan 3.0, and Muse Video (from 3 credits/clip) — see [Compare 39 Models](https://generatoraifree.com/compare-ai-video-models).
- **Watermarks & Cloud Storage:** Unpaid guest and free Standard exports carry a centered `generatoraifree.com` watermark; completing any paid order (starting at **US$10 / 1,000 permanent credits** via Waffo Pancake & PayPal) unlocks clean downloads for eligible account clips still accessible within retention. Private cloud storage retention scales by tier: Free **7 days**, Credit Packs & Lite **30 days**, Plus **90 days**, Pro **180 days**, Max **365 days**.
- **Limitations:** Direct video `edit`/`extend` is not exposed by current upstream cloud APIs, and AI Image Studio is currently in preview on production.

## Start With the Creator Tutorials

1. [Getting Started with Free AI Video Credits & Multi-Model Budgets](./guides/01-getting-started-free-credits.md)
2. [Image-to-Video Reference Photo Preparation & Motion Prompting](./guides/02-image-to-video-photo-prep.md)
3. [Text-to-Video Single-Shot Prompting & Multi-Model Selection](./guides/03-text-to-video-single-shot-prompts.md)
4. [First & Last Frame Transitions & Offline Preflight Troubleshooting](./guides/04-first-last-frame-and-troubleshooting.md)
5. [HappyWan (Wan 4.0) Preview Specs, JSON Payload Validation & 3-Shot Product Playbook](./guides/05-happywan-wan4-preview-and-payload-guide.md) (also live with a free browser JSON draft editor & 20 FAQs at [generatoraifree.com/happywan-preview](https://generatoraifree.com/happywan-preview))
6. [MiniMax H3 Cloud 2K First & Last Frame: Building a 9s 9:16 One-Take Studio Portrait](./guides/06-minimax-h3-2k-first-last-frame-one-take.md) (watch the verified 2K 9:16 showcase & keyframes at [generatoraifree.com/minimax-h3-video-generator#h3-real-case](https://generatoraifree.com/minimax-h3-video-generator#h3-real-case))
7. [Nano Banana 3 (`gemini-nano-banana-3`): 1K–8K Specs, 3–6 PNG Layers, Editable SVGs & Prompt Builder Guide](./guides/07-nano-banana-3-layers-svg-8k-guide.md) (free prompt & API draft builder + 20 FAQs at [generatoraifree.com/nano-banana-3](https://generatoraifree.com/nano-banana-3))
8. [2026 Per-Clip AI Video Cost Benchmark: Veo 3.1 vs Kling 4.0 vs Seedance 2.5 vs Wan 3.0 vs MAGI-2 (720p & 1080p)](./guides/08-2026-per-clip-ai-video-cost-benchmark.md) (live interactive calculator & quote table at [generatoraifree.com/pricing#per-clip-cost-benchmark](https://generatoraifree.com/pricing#per-clip-cost-benchmark))
9. [Same-Photo AI Image-to-Video Test (2026): Unedited 5s MP4s, Label Preservation & Watermark Placement Proof](./guides/09-same-photo-image-to-video-unedited-benchmark.md) (unedited raw MP4 downloads, contact strips & watermark proof at [generatoraifree.com/ai-video-benchmarks](https://generatoraifree.com/ai-video-benchmarks))
10. [Free AI Image-to-Video Without Login (2026): Live 5s MP4 Trial, Watermark Rules & 39-Model Studio](./guides/10-no-login-5s-image-to-video-and-39-model-guide.md) (try the live no-login 5s trial at [generatoraifree.com/image-to-video](https://generatoraifree.com/image-to-video) + [HappyWan 2–45s](https://generatoraifree.com/happywan))

## What This Offline Tool Does

- **Shot & Prompt Preflight Validation:** Rejects unsupported models, invalid scene/duration/resolution combinations, unknown JSON keys, prompts under 8 characters or above model limits, and missing start/end reference frames.
- **Reference-Frame Preflight:** Enforces PNG/JPG/JPEG/WebP, `<= 10 MB`, minimum short edge `>= 320 px` (`320 px` passes; `319 px` fails), and flags >15% aspect-ratio mismatches between First & Last frames. The browser version reads actual pixel dimensions locally using the browser image decoder with zero uploads.
- **Exact Credit Calculation & Plan A vs Plan B Comparison:** Computes Standard (free-credit eligible) vs Paid Cloud (purchased-only) credit totals, signed budget remaining (`budgetCredits - totalCredits`), signed comparison deltas (`planA - planB`) with explicit tie detection, and the lowest fitting Generator AI Free tier.
- **Exports:** Deterministic **JSON**, **CSV**, and **Markdown Production Brief** exports in both the CLI and standalone browser UI.

## Installation & Usage

> **Registry status:** Publication to the public npm registry (`generatoraifree-shot-planner@1.0.0`) is pending maintainer CLI sign-in. Until published on npm, clone this repository or install from the verified release tarball (`node >= 20` required).

### Run from GitHub Clone (Verified)

```bash
git clone https://github.com/cydiz/generatoraifree-shot-planner.git
cd generatoraifree-shot-planner
npm test

# Validate a starter plan (JSON output, exit 0)
node ./bin/shot-planner.js examples/free-welcome-starter.json

# Export a CSV shot sheet
node ./bin/shot-planner.js examples/cloud-product-reel.json --format csv

# Export a Markdown production brief from stdin
cat examples/free-welcome-starter.json | node ./bin/shot-planner.js --stdin --format markdown

# Compare Plan A minus Plan B (delta = planA - planB)
node ./bin/shot-planner.js --compare examples/cloud-product-reel.json examples/budget-plan-b.json --format csv
```

### JavaScript / ESM Library Usage

```js
import { evaluateShotPlan, compareShotPlans, formatPlanCsv } from "./index.js";

const result = evaluateShotPlan({
  projectName: "Two-Clip Free Starter",
  budgetCredits: 100,
  shots: [
    {
      title: "Opening Pour",
      model: "minimax-h3-standard",
      scene: "text-to-video",
      duration: 5,
      resolution: "native",
      aspectRatio: "16:9",
      prompt: "Warm sunlit espresso pouring slowly into a ceramic cup with natural cafe sound.",
    },
  ],
});

console.log(result.summary.totalCredits);     // 40
console.log(result.summary.remainingCredits); // 60
console.log(formatPlanCsv(result));
```

### Exit Codes

- `0` — Plan or comparison passed all checks
- `1` — Validation error (invalid model/duration/frame metadata/unknown key)
- `2` — CLI usage error, unreadable file, or malformed JSON

## Included Standalone Distributions

- `web/` — Offline browser planner (runs locally or on Hugging Face Static Spaces, supports local image preflight and real CSV/JSON/Markdown downloads).
- `chrome-extension/` — Manifest V3 Chrome extension with **zero special permissions** and **zero host permissions** (`permissions: []`).
- `docker/Dockerfile` — Minimal Node 22 Alpine container running as non-root `USER node`, verified with `--network none`.

## Third-Party Relationship & License

Generator AI Free (`https://generatoraifree.com`) is an independent multi-model web platform and is not affiliated with MiniMax, Sand.ai (MAGI-2), Google (Veo), Kuaishou (Kling), ByteDance (Seedance), or Alibaba (Wan).

This repository is licensed under the **MIT License** ([LICENSE](./LICENSE)), covering strictly the original standalone tools, scripts, examples, and tutorials contained here. It does **not** open-source the Generator AI Free web application, commercial templates, backend code, or model weights.

Support: `hello@generatoraifree.com` · Live product: [generatoraifree.com](https://generatoraifree.com/) · [Pricing](https://generatoraifree.com/pricing)
