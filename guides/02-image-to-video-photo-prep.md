# Image-to-Video Reference Photo Preparation & Motion Prompting

**Goal:** Prepare clean PNG, JPEG, or WebP still frames for [Generator AI Free Image to Video](https://generatoraifree.com/image-to-video) so your subject keeps sharp framing and predictable camera motion.

## Prerequisites

- One still image you have permission to animate (PNG, JPG/JPEG, or WebP, **<= 10 MB**, recommended short edge **>= 320 px**, clean aspect ratio matching `16:9`, `9:16`, `1:1`, `4:3`, or `3:4`).
- Signed-in account at [generatoraifree.com/image-to-video](https://generatoraifree.com/image-to-video). MiniMax H3 Standard costs **50 credits** for 5s (free-credit eligible); Paid Cloud options include Veo 3.1 (40 cr/8s), MAGI-2 (115 cr/5s at 1080p), and Muse Video (from 3 cr/3s).

## Step-by-Step Workflow

1. **Check dimensions before uploading:** Use the browser preflight checker (`web/index.html`) or CLI validator (`gaf-shot-planner`) to confirm the file is valid PNG/JPEG/WebP, <= 10 MB, and has a short edge of at least **320 px**. Passing metadata validation does not guarantee visual fidelity, but it catches tiny thumbnails and oversized files early.
2. **Keep the prompt focused on motion, not re-describing the still image:** Because the model already sees your reference photo, spend your prompt on camera path, subject action, lighting shift, and ambient audio.
3. **Use a reproducible motion recipe (copy-ready example):**
   - *Product hero:* `Slow clockwise camera orbit around the matte coffee bag on a walnut table, soft rim light shimmer across the label, keep logo geometry steady, quiet studio ambience.`
   - *Portrait animation:* `Subtle breathing motion, gentle breeze moving loose hair strands, warm golden-hour sidelight slowly brightening, slight handheld 50mm lens drift.`
4. **Start with a 5-second test clip:** Validate framing and label stability at 5s (50 credits on Standard) before committing credits to 10s/15s or higher-cost Cloud models.
5. **Download before retention expiry:** Free accounts retain private cloud outputs for **7 days** (Credit Packs & Lite 30 days, Plus 90 days, Pro 180 days, Max 365 days). Cloud reference uploads use temporary provider links (~3 days).

## Known Limitations

- Reference-frame metadata checks cannot detect blurry source photos, low contrast, or occluded hands/text.
- Dense small text on product labels can still warp under aggressive camera sweeps; keep camera motion gentle (`slow dolly-in`, `subtle pan`).

## Troubleshooting

- **Subject drifts or morphs:** Reduce competing motion verbs to one camera move plus one subject action, and shorten the clip to 5 seconds.
- **Watermark appears on free export:** Free unpaid Standard downloads include a centered watermark. Any paid order (from US$3.99 Trial Pack) retroactively unlocks the clean original file without re-rendering.

**Next guide:** [Text-to-Video Single-Shot Prompting](./03-text-to-video-single-shot-prompts.md) · Live tool: [generatoraifree.com/image-to-video](https://generatoraifree.com/image-to-video)
