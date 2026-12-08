# HappyWan (Wan 4.0) Preview Specs, JSON Payload Validation & 3-Shot Product Playbook

**Goal:** Prepare clean, schema-valid **HappyWan (Wan 4.0)** JSON request drafts ahead of aggregator general availability—without confusing Alibaba Cloud's full Model Studio specs with APIMart's narrower preview schema—and map your product brief to live alternatives on [Generator AI Free](https://generatoraifree.com/happywan-preview) (`https://generatoraifree.com/happywan-preview`).

> **Scope & Independence Notice**
> As of **December 8, 2026**, APIMart lists `happywan` as **coming soon**. [Generator AI Free](https://generatoraifree.com/) intentionally keeps `happywan` out of its billable video catalog and provides a **free, zero-login, client-side JSON draft editor** at [`/happywan-preview`](https://generatoraifree.com/happywan-preview). Generator AI Free is an independent platform and is not affiliated with, endorsed by, or sponsored by Alibaba Cloud, the Wan team, or APIMart.

## 3-Tier Facts Comparison: Official vs. APIMart Preview vs. Live Studio

| Specification | Alibaba Cloud Official (Wan 4.0) | APIMart Preview Draft Schema | Live Today on Generator AI Free |
| --- | --- | --- | --- |
| **Availability & billing** | Released on Alibaba Cloud Model Studio (`happywan` / `happywan-prime`) | Coming soon (free JSON drafting only; rendering & Studio quote await GA) | **37 live video models** (1 free-trial MiniMax H3 Standard + 36 paid Cloud models) |
| **Single-pass duration** | Up to **45 seconds** (2–45s or auto, 24 fps) | **2–30 whole seconds** (combined ref video duration + output ≤ 30s) | MAGI-2: **4–30s** · H3 Standard & Wan 3.0: **5–15s** |
| **Multimodal references** | Up to **70 inputs** (50 images + 10 videos ≤45s + 10 audio ≤45s) | Up to **20 refs** (10 images + 5 videos + 5 audio) or 1–2 keyframes | **Live MAGI-2 Omni-Ref**: 20 assets (10 images, 5 videos, 5 audio) at **$0 surcharge** |
| **Resolutions & ratios** | 480p / 720p / 1080p across 16:9, 9:16, 1:1, 21:9 & adaptive | `480P` / `720P` / `1080P` · `adaptive`, `16:9`, `9:16`, `1:1`, `21:9`, `4:3`, `3:4` | 480p–4K (MAGI-2 1080p; Veo 3.1 & Seedance 2.5 up to 4K) |
| **Modes** | T2V, I2V/Keyframe, Reference-to-Video, Video Edit & Video Extend | `text`, `reference`, `frame` (edit/extend absent in preview schema) | T2V, I2V, First & Last Frame, and 20-asset MAGI-2 Omni-Reference |
| **Native audio** | Synchronized dialogue, SFX & ambience (30+ languages/dialects) | Optional `audio: true/false` + `audio_urls` in `reference` mode | H3 Standard, MAGI-2, Veo 3.1, Kling 4.0, Seedance 2.5 & Wan 3.0 |

## Validated Preview JSON Payloads

All three preview modes share `model: "happywan"`, `prompt` (≤ 20,000 chars), integer `duration` (`2..30`), `resolution` (`480P` / `720P` / `1080P`), `size`, and `audio` (`true` / `false`).

### 1. Text Mode (omit `generation_type` and media URLs)

```json
{
  "model": "happywan",
  "prompt": "Vertical shot. A blue enamel mug sits in the middle of a wooden table, handle facing right. Hold for two seconds, then push in gently toward the rim. The mug stays still. Keep the window light on the left. Only soft rain is audible.",
  "duration": 5,
  "resolution": "1080P",
  "size": "9:16",
  "audio": true
}
```

### 2. Mixed Multimodal Reference Mode (`generation_type: "reference"`)

Up to `10` `image_urls`, `5` `video_urls`, and `5` `audio_urls` (all `http://` or `https://`; combined reference video length + output `duration` ≤ `30` seconds):

```json
{
  "model": "happywan",
  "prompt": "Vertical shot. Keep the blue enamel mug's dark rim, curved right-side handle, and front lettering identical to the product photo. Hold two seconds, then push in gently toward the rim under soft left window light.",
  "duration": 5,
  "resolution": "1080P",
  "size": "9:16",
  "audio": true,
  "generation_type": "reference",
  "image_urls": [
    "https://example.com/assets/enamel-mug-front-3-4.jpg"
  ]
}
```

### 3. Ordered First & Last Frame Mode (`generation_type: "frame"`)

Accepts `1–2` ordered `image_urls` only (`video_urls` and `audio_urls` are not allowed):

```json
{
  "model": "happywan",
  "prompt": "Locked tripod over a wooden table. The matte gift box lid hinges open cleanly from the back edge to reveal the blue enamel mug inside. Box size and printed face pattern remain fixed throughout.",
  "duration": 5,
  "resolution": "1080P",
  "size": "9:16",
  "audio": false,
  "generation_type": "frame",
  "image_urls": [
    "https://example.com/assets/gift-box-closed.jpg",
    "https://example.com/assets/gift-box-open-mug.jpg"
  ]
}
```

### Async Polling Reference (Once Live)

1. `POST /v1/videos/generations` → capture `data[0].task_id`
2. `GET /v1/tasks/{task_id}` → read final video URL from `data.result.videos[0].url[0]`

## 3-Shot Product Video Playbook

1. **Shot 1 (Text Mode):** Assign the camera one simple motion (hold 2s, slow push-in toward the rim) while keeping the product static. Verify the handle stays on the right side without rotating toward the lens.
2. **Shot 2 (Mixed References):** Attach one clean front three-quarter product photo and call out identifying landmarks (rim, handle curve, front lettering). Avoid supplying two photos with conflicting label revisions.
3. **Shot 3 (First & Last Frame):** Capture closed-box and open-box photos on a locked tripod; put closed first and open second. Verify box scale and printed surface stay constant across the hinge motion.

## Live Alternatives Available Today

- **Free starter trial (no card required):** 100 welcome credits (30-day validity) + +5 daily check-in credits for **MiniMax H3 Standard** (`40` cr / 5s T2V, `50` cr / 5s I2V & First/Last Frame, native audio).
- **Live 20-asset Omni-Reference (4–30s):** Native **MAGI-2** (`115` cr / 5s 1080p, 10 images + 5 videos + 5 audio at $0 reference surcharge).
- **Live Wan & flagship Cloud models:** **Wan 3.0 Video** (`188` cr / 5s 1080p), **Veo 3.1 Fast** (`40` cr / 8s 1080p), **Kling 4.0** (`300` cr / 5s 1080p), and **Seedance 2.5** (`764` cr / 5s 1080p).
- **Non-expiring permanent credit packs:** Starting at **US$10 (1,000 permanent credits)** via **Waffo Pancake** and **PayPal**, with 100% auto-refund on confirmed failures or >30-minute timeouts.

## Related Links

- [HappyWan (Wan 4.0) Guide, Free JSON Draft Editor & 20-FAQ (EN)](https://generatoraifree.com/happywan-preview)
- [HappyWan（Wan 4.0）指南、免费 JSON 草稿工具与 20 问 FAQ (ZH)](https://generatoraifree.com/zh/happywan-preview)
- [Live 20-Asset MAGI-2 Omni-Reference](https://generatoraifree.com/magi-2-omni-reference)
- [Compare All 37 Live AI Video Models](https://generatoraifree.com/compare-ai-video-models)
- [Pricing & Credit Packs](https://generatoraifree.com/pricing)
- Support: `hello@generatoraifree.com`
