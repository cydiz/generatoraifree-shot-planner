# Text-to-Video Single-Shot Prompting & Multi-Model Selection

**Goal:** Write structured single-shot prompts for [Generator AI Free Text to Video](https://generatoraifree.com/text-to-video) and compare credit costs across MiniMax H3 Standard and Paid Cloud models before rendering.

## The 5-Part Single-Shot Formula

`[Camera & Framing] + [Concrete Subject] + [Single Primary Action] + [Lighting & Environment] + [Native Audio Cue]`

### Reproducible Example Prompt

> Medium close-up slow dolly-in on a ceramic pour-over dripper in a sunlit Kyoto cafe, hot water spiraling steadily over dark coffee grounds as wispy steam rises through warm window beams, soft pouring water and distant quiet ceramic clinks.

## Choosing the Right Model & Budget

| Model | Free Credits? | Supported Durations | Resolution | Verified Credit Example | Best Fit |
| --- | --- | --- | --- | --- | --- |
| MiniMax H3 Standard | **Yes** (100 welcome + 5/day) | 5s, 10s, 15s | Native (24 fps) | 40 cr (5s T2V) | Free draft tests & quick single shots |
| Muse Video | Purchased only | 3–10s | 720p | 3 cr (3s) / 5 cr (5s) | Ultra-low-cost B-roll drafts |
| Veo 3.1 | Purchased only | 8s fixed | 720p / 1080p / 4K | 40 cr (8s 1080p) | Smooth 8s commercial shots |
| MAGI-2 (1080p Audio) | Purchased only | 4–30s | 1080p | 115 cr (5s) / 229 cr (10s) | Continuous multi-beat scenes (up to 15,000-char prompt) |
| Wan 3.0 Video | Purchased only | 3–15s | 480p / 720p / 1080p | 94 cr (5s 720p) / 188 cr (5s 1080p) | Balanced mid-tier motion |
| Kling 4.0 | Purchased only | 3–15s | 720p / 1080p | 200 cr (5s 720p) / 300 cr (5s 1080p) | High-detail cinematic camera motion |

## Comparing Two Shot Plans Offline

Use the CLI `--compare` mode (`planA - planB`) to quantify credit savings before submitting:

```bash
gaf-shot-planner --compare examples/cloud-product-reel.json examples/budget-plan-b.json --format csv
```

Plan A totals **160 credits** (Veo 3.1 8s 1080p = 40 + MAGI-2 5s 1080p = 115 + Muse 5s 720p = 5) vs Plan B at **388 credits** (Kling 4.0 5s 720p = 200 + Wan 3.0 5s 1080p = 188), yielding a signed delta of **`-228` credits** (`plan-a-cheaper`).

## Troubleshooting

- **Scene feels chaotic or jumps between locations:** Split multi-scene scripts into separate 5-second shots and edit them together, or use MAGI-2 for a single continuous 10–30s camera path.
- **No audio or mismatched sound:** Specify natural diegetic sound cues (rain, footsteps, wind, room tone) rather than vague words like "epic soundtrack"; note Muse Video outputs silent clips.

**Next guide:** [First & Last Frame Transitions & Troubleshooting](./04-first-last-frame-and-troubleshooting.md) · Live tool: [generatoraifree.com/text-to-video](https://generatoraifree.com/text-to-video)
