# Same-Photo AI Image-to-Video Test (2026): Unedited 5s MP4s, Label Preservation & Watermark Placement Proof

> **Disclosure:** Published by the independent engineering team behind [Generator AI Free](https://generatoraifree.com/) (`https://generatoraifree.com`), a 38-model browser AI video & image studio (unaffiliated with ByteDance, xAI, MiniMax, Google, or Kuaishou; not an article generator and unrelated to `articlegeneratoraifree.com`). Every source photo, raw MP4, credit quote, and watermark frame below is unedited production output verified through December 13, 2026.

When e-commerce sellers or video editors test an AI image-to-video tool on a product photo, marketing reels rarely answer the four practical questions that matter:

1. **What does the unedited 5-second MP4 actually look like** next to the exact input photograph?
2. **Does the product shape, table perspective, or cup geometry warp** during a gentle push-in?
3. **Does the clip include native audio**, and how long did the upstream render queue actually take?
4. **If I test the free tier first, where exactly does the watermark sit** — and how do I remove it?

Below is our reproducible same-photo test comparing two sub-`$0.30` Cloud models (`Seedance 1.0 Pro Fast` vs `Grok Imagine 1.5 Video Ext`) plus our exact free-tier `MiniMax H3 Standard` watermark placement proof — with direct, pre-login downloadable raw files.

---

## 1. Controlled Same-Photo Setup (1280×720 CC0 Coffee Cup)

- **Source photograph (`1280×720`, 16:9 CC0):** [Download original `input.jpg`](https://generatoraifree.com/benchmarks/2026-12-07-coffee/input.jpg)
- **Identical motion prompt used across both models:**
  > *"Slow smooth dolly-in toward the coffee cup on the wooden table; gentle rising steam wisps above the crema; warm natural café window light stays steady; no camera shake, no extra objects, preserve cup shape and saucer reflections."*
- **Target settings:** `Image to Video` · `5 seconds` · `720p` · `16:9` · Single run, zero cherry-picking, zero post-editing.

---

## 2. Side-by-Side Unedited Results (Raw MP4 + Measured Specs)

| Metric | **Seedance 1.0 Pro Fast** (`seedance-1-0-pro-fast`) | **Grok Imagine 1.5 Video Ext** (`grok-imagine-1.5-video-ext`) |
| :--- | :--- | :--- |
| **Live Credit Cost** | `29` purchased credits (`~$0.29` Starter / `~$0.14` Pro Annual) | `28` purchased credits (`~$0.28` Starter / `~$0.14` Pro Annual) |
| **Measured Resolution** | `1248×704` (`24 fps`, H.264) | `1280×720` (`24 fps`, H.264) |
| **Measured Duration** | `5.04s` | `5.04s` |
| **Audio Track** | Silent (video stream only) | **AAC audio track present** |
| **Provider Processing Time** | `28s` | `50s` |
| **Unedited Raw MP4** | [Download `seedance-1-0-pro-fast.mp4`](https://generatoraifree.com/benchmarks/2026-12-07-coffee/seedance-1-0-pro-fast.mp4) | [Download `grok-imagine-1.5-video-ext.mp4`](https://generatoraifree.com/benchmarks/2026-12-07-coffee/grok-imagine-1.5-video-ext.mp4) |

**What our frame-by-frame inspection showed (honest trade-offs):**
- **Choose `Seedance 1.0 Pro Fast` (`29` cr)** when turnaround speed (`28s` vs `50s`) and clean silent B-roll for your own soundtrack/voiceover matter most. Note the slight horizontal/vertical quantization (`1248×704` instead of strict `1280×720`).
- **Choose `Grok Imagine 1.5 Video Ext` (`28` cr)** when you want true `1280×720` dimensions plus an automatically generated AAC ambient audio track in a single pass, and can tolerate ~`50s` processing time.
- **Important limitation:** Neither model guarantees zero drift on tiny printed packaging labels across all 120 frames. Always inspect start, midpoint, and end frames before running paid product ads.

Full 3-frame contact strips, SHA-256 notes, and our step-by-step product video export checklist live at [generatoraifree.com/ai-video-benchmarks#coffee-comparison](https://generatoraifree.com/ai-video-benchmarks#coffee-comparison) and [generatoraifree.com/product-video-guide#coffee-case](https://generatoraifree.com/product-video-guide#coffee-case).

---

## 3. Exact Free-Tier Watermark Placement Proof (`MiniMax H3 Standard`)

Many free AI video pages claim "free export" without showing where the watermark sits until after you render. On **Generator AI Free**:

- **Free starter path (zero credit card, Google or verified email OTP login required):** Eligible new Google accounts receive `100` one-time welcome credits (valid 30 days) + `+5` daily check-in credits (7-day rolling validity), usable on hosted **MiniMax H3 Standard** (`50 / 100 / 150` credits for `5s / 10s / 15s` Image to Video, `24 fps` MP4 retaining native audio).
- **Exact unpaid watermark spec (`wm-v4-gaf`):** Centered `(W-w)/2:(H-h)/2`, `65%` opacity, scaled to `~19%` of video width (`170 px` wide on an `896×512` clip).
- **Real side-by-side frame proof (Watermarked Free vs. Clean Paid Master):** [View `h3-free-watermark-comparison.jpg`](https://generatoraifree.com/benchmarks/2026-12-13-watermark/h3-free-watermark-comparison.jpg)
- **How removal works:** Completing any paid order — starting from the **US`$10` Starter Pack (`1,000` non-expiring credits)** — immediately unlocks watermark-free downloads **retroactively for both previously generated and new clips**.

---

## 4. Direct Links & Verification Resources

- Image to Video Studio + Free Terms Checklist: [https://generatoraifree.com/image-to-video#free-terms-checklist](https://generatoraifree.com/image-to-video#free-terms-checklist)
- Same-Photo Benchmark & Methodology: [https://generatoraifree.com/ai-video-benchmarks#coffee-comparison](https://generatoraifree.com/ai-video-benchmarks#coffee-comparison)
- Watermark Placement Proof: [https://generatoraifree.com/image-to-video#watermark-placement-proof](https://generatoraifree.com/image-to-video#watermark-placement-proof)
- Per-Clip 720p/1080p USD Cost Table (All 38 Models): [https://generatoraifree.com/pricing#per-clip-cost-benchmark](https://generatoraifree.com/pricing#per-clip-cost-benchmark)
- Open-Source Image & Shot Preflight Tool (GitHub): [https://github.com/cydiz/generatoraifree-shot-planner](https://github.com/cydiz/generatoraifree-shot-planner)
