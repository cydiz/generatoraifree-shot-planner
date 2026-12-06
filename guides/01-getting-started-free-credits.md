# Getting Started with Free AI Video Credits & Multi-Model Budgets

**Goal:** Generate your first two 5-second AI videos on [Generator AI Free](https://generatoraifree.com/) without a credit card, understand the boundary between free Standard credits and Paid Cloud models, and plan credit budgets before submitting a job.

## Prerequisites

- A browser and an account signed in via Google or Email verification code at [generatoraifree.com/sign-in](https://generatoraifree.com/sign-in).
- Eligible new accounts receive **100 one-time welcome credits** (valid for **30 days**) plus **+5 daily check-in credits** (7-day rolling validity).

## Step-by-Step Workflow

1. **Open the free video entry page:** Visit [Free AI Video Generator](https://generatoraifree.com/free-ai-video-generator) or the full workbench at [AI Video Studio](https://generatoraifree.com/ai-video-generator).
2. **Choose MiniMax H3 Standard for free credits:** Welcome credits and daily check-in credits apply strictly to **MiniMax H3 Standard** (24 fps MP4 with native audio):
   - Text to Video: **40 credits** (5s), **80 credits** (10s), **120 credits** (15s)
   - Image to Video: **50 credits** (5s), **100 credits** (10s), **150 credits** (15s)
   - First & Last Frame: **50 credits** (5s), **100 credits** (10s), **150 credits** (15s)
3. **Plan two free 5-second shots within 100 welcome credits:**
   - Shot 1 (5s Text to Video) = `40` credits
   - Shot 2 (5s Image to Video) = `50` credits
   - Total = `90` credits (`10` welcome credits remaining).
4. **Preflight offline before rendering:** Run `examples/free-welcome-starter.json` through `gaf-shot-planner` to confirm shot validity, exact credit totals, and plan eligibility before you paste prompts into the studio.
5. **Know when to switch to Paid Cloud models:** Cloud models (including native MAGI-2 1080p audio 4–30s, Veo 3.1, Kling 4.0, Seedance 2.5, Wan 3.0, and budget Muse Video from 3 credits/clip) require **purchased credits** from [Pricing](https://generatoraifree.com/pricing):
   - Lowest entry: **US$3.99 Trial Pack** (320 permanent credits, never expire, no auto-renewal, 30-day cloud storage).
   - Monthly & annual plans: Lite ($10/mo, 1,200 cr, 30d storage), Plus ($20/mo, 2,800 cr, 90d storage), Pro ($40/mo, 6,000 cr, 2× parallel, 180d storage), Max ($80/mo, 13,000 cr, 4× parallel, 365d storage).

## Watermarks, Refunds & Storage Limits

- **Watermarks:** Unpaid free Standard exports carry a centered semi-transparent `generatoraifree.com` watermark. Completing any paid order (starting at the US$3.99 Trial Pack) retroactively unlocks watermark-free masters for both past and newly generated clips.
- **Automatic refunds:** Confirmed failures, moderation blocks, or tasks that exceed 30 minutes without delivery automatically refund 100% of reserved credits.
- **Cloud retention:** Private outputs are stored by plan tier — Free 7 days, Credit Packs & Lite 30 days, Plus 90 days, Pro 180 days, Max 365 days. Download files you want to archive locally before expiry.
- **Scope limits:** Direct video edit/extend endpoints are not exposed by current upstream cloud APIs, and AI Image Studio is currently in preview on production.

## Troubleshooting

- **"Purchased credits required" message:** You selected one of the 36 Paid Cloud models while holding only welcome or daily check-in credits. Switch back to MiniMax H3 Standard or top up a permanent credit pack at [generatoraifree.com/pricing](https://generatoraifree.com/pricing).
- **Task appears stuck:** Refresh the workbench; running tasks preserve queue position without double-charging. If a task fails to finish within 30 minutes, reserved credits return automatically.

**Next guide:** [Image-to-Video Reference Photo Prep](./02-image-to-video-photo-prep.md) · Live tool: [generatoraifree.com/free-ai-video-generator](https://generatoraifree.com/free-ai-video-generator)
