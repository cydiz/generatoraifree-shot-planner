# First & Last Frame Transitions & Offline Preflight Troubleshooting

**Goal:** Build controlled start-to-end visual transitions on [Generator AI Free](https://generatoraifree.com/ai-first-and-last-frame-generator) while avoiding aspect-ratio warps, invalid parameters, and wasted credits.

## Prerequisites

- **Two matching reference images** (`startFrame` and `endFrame`) in PNG, JPG/JPEG, or WebP, each <= 10 MB and short edge >= 320 px.
- Both frames should share the **same aspect ratio** (our offline preflight warns whenever frame aspect ratios differ by more than 15%).

## Step-by-Step Workflow

1. **Match framing across Start & End frames:** Keep horizon height, lens focal length, and aspect ratio aligned (for example, both `1920x1080` `16:9` frames for an empty-room-to-furnished-room transition).
2. **Run offline preflight first:** Put both frames into a shot JSON (see `examples/cloud-product-reel.json`) or load them into `web/index.html` to verify pixel dimensions, aspect-ratio delta, and exact credit cost (`50` credits for 5s on MiniMax H3 Standard, `115` credits for 5s on MAGI-2 1080p).
3. **Describe the bridge, not only the endpoints:** Tell the model *how* the camera and light move from frame A to frame B:
   > Smooth forward camera glide as sunlight shifts from cool dawn to warm afternoon, furniture and soft shadows settling naturally into place with subtle indoor room tone.
4. **Check live studio quote before clicking Generate:** Generator AI Free always displays the server-calculated credit quote before deducting credits.

## Common Failures & Fixes

| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| Offline preflight fails with `short edge < 320px` | Reference image is too small (e.g. 319px thumbnail) | Export a cleaner source image with short edge >= 320 px (720p+ recommended). |
| Preflight warns `aspect ratios differ by >15%` | Start frame is portrait (`9:16`) while End frame is landscape (`16:9`) | Crop both frames to the same aspect ratio before uploading. |
| Transition morphs awkwardly in the middle | Camera angle or subject scale changed too drastically between frames | Generate or stage an intermediate framing where camera height stays consistent. |
| Task blocked before rendering | Prompt triggered safety moderation | Rewrite without restricted topics; reserved credits auto-refund 100%. |
| Need to extend an already-generated clip | Upstream cloud APIs do not expose direct video `edit`/`extend` | Extract the final frame from your rendered MP4 and submit it as the start frame in Image to Video or First & Last Frame. |

## Related Links

- [Generator AI Free — First & Last Frame Generator](https://generatoraifree.com/ai-first-and-last-frame-generator)
- [Generator AI Free — FAQ & Help Center](https://generatoraifree.com/faq)
- [Generator AI Free — Pricing & Credit Packs](https://generatoraifree.com/pricing)
- Support: `hello@generatoraifree.com`
