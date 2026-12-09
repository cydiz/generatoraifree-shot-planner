# MiniMax H3 Cloud 2K First & Last Frame: Building a 9s 9:16 One-Take Studio Portrait

> **Disclosure:** Published by the independent team behind [Generator AI Free](https://generatoraifree.com/) (`https://generatoraifree.com`). Generator AI Free is an independent multi-model browser platform and is not affiliated with or endorsed by MiniMax. All specs, file measurements, and credit quotes below were verified on a real production render completed on December 8, 2026.

Live showcase (playable MP4, Start/End keyframes, and full prompt):  
**https://generatoraifree.com/minimax-h3-video-generator#h3-real-case**

---

## Why Use First & Last Frame for Vertical One-Take Camera Pans?

When generating a 9:16 vertical camera rise (for example, panning from shoes at floor level up to a waist-up studio portrait) with single-image **Image-to-Video**, video models frequently drift in one of three ways:

1. **Identity drift mid-pan:** The face that enters frame at second 4 no longer matches the reference styling or lighting.
2. **Fabric and proportion morphing:** Skirts, sleeves, necklaces, or studio backdrops warp while crossing the midpoint of the shot.
3. **Hard cuts or zoom artifacts:** Instead of a continuous vertical tilt/pedestal move, the model inserts a jump cut to reach the face.

**First & Last Frame** constrains both boundary states of the shot. You define the exact starting composition (`image_urls[0]`) and the exact ending portrait (`image_urls[1]`), then use a time-coded single-shot prompt to choreograph how the camera travels from Frame A to Frame B.

---

## Verified Render Metadata (December 8, 2026)

| Parameter | Verified Production Value |
| :--- | :--- |
| **Model** | MiniMax H3 Cloud 2K (`MiniMax-H3`) |
| **Mode** | First & Last Frame (`first-last-frame`) |
| **Aspect Ratio / Source Resolution** | 9:16 vertical · `1456×2544` 2K master (web HD delivery: `1080×1888`) |
| **Frame Rate & Measured Duration** | `24 fps` · `9.4s` measured (9s request) |
| **Audio Track** | Native stereo AAC (`48 kHz`), subtle indoor studio room ambience & subtle movement foley |
| **Server-Verified Quote** | `236` purchased credits at live Generator AI Free Cloud rates |
| **Free-Tier Equivalent for Drafting** | MiniMax H3 Standard First & Last Frame: `50` credits for 5s (eligible for 100 free welcome credits valid 30 days, no credit card) |

---

## Step 1: Prepare Matched Start and End Keyframes

Before spending Cloud 2K credits, lock visual continuity across both reference images:

1. **Generate or shoot a single master full-body reference first** against a clean, evenly lit seamless light-gray studio wall and floor.
2. **Derive two matched crops/frames with identical lens perspective (~2× smartphone focal length, ~1.5 m distance):**
   - **Start Frame (`first.jpg`):** Low-angle centered frame showing ivory peep-toe heels, ankles, and lower calves on the seamless gray floor.
   - **End Frame (`last.jpg`):** Waist-up portrait of the same subject (black low ponytail, thin silver necklace, pastel sky-blue ribbed knit long-sleeve top, white mini skirt waistband) against the exact same soft-lit gray backdrop.
3. **Run offline preflight checks** before uploading (PNG/JPG/WebP, `<= 10 MB`, minimum short edge `>= 320 px`, matching 9:16 aspect ratio so the aspect-ratio delta stays at `0%`). You can validate both files locally with zero uploads using `generatoraifree-shot-planner`.

---

## Step 2: Use a Time-Coded Beat Prompt (No Cuts, No Zoom)

Rather than writing vague mood adjectives, divide the 9 seconds into explicit vertical travel checkpoints and reserve the second half for a clean settle and natural micro-expression:

```text
A single continuous 9-second 9:16 photorealistic studio portrait with no cuts,
flashbacks, jumps, or zoom. Soft, even studio lighting against a seamless
light-gray wall and floor, preserving natural skin texture and fabric detail.
Camera stays ~1.5 m directly in front of the subject (2x rear smartphone lens
perspective).

- 0–1s: Start on the first frame (ivory peep-toe heels and ankles still). Begin
  a slow, steady vertical rise.
- 1–2s: Glide smoothly up the calves to the knees; heels exit the bottom edge
  as the white mini skirt hem enters the top edge.
- 2–3s: Pass steadily across the white mini skirt and waistline.
- 3–4.5s: Travel smoothly over the pastel sky-blue ribbed knit top, thin silver
  necklace, and chin, revealing the full face and head and settling cleanly
  onto the waist-up last-frame composition.
- 4.5–9s: Hold steady in the waist-up framing. The subject glances slightly
  left of camera with a warm, natural smile, slowly raises her right hand near
  her chin, then lowers it smoothly to close the shot.

Audio: very soft indoor studio room ambience and subtle fabric movement only;
no background music and no speech.
```

Why the `4.5s travel + 4.5s hold` split works:
- Giving the camera **4.5 seconds** to travel full-body prevents motion smear during the vertical pedestal move.
- Reserving **4.5 seconds** after landing lets the model stabilize facial fidelity and perform one believable gesture without rushing into the end boundary.

---

## Step 3: Contact-Sheet QA & Sharp Poster Selection

Never judge a 9-second AI video only from frame 1 or its final frame. Our verification workflow extracts a 6-frame inspection sheet (`0.5s`, `2.0s`, `3.5s`, `5.0s`, `6.25s`, `8.0s`) via `ffmpeg` to check:

1. **Continuity during transit (`2.0s` & `3.5s`):** Verify garment boundaries (white skirt → sky-blue ribbed knit → silver necklace) transition smoothly without warped hands or duplicated limbs.
2. **Poster frame sharpness:** On this run, frame 180 (`7.5s`) caught subtle motion blur while the hand was moving near the chin. Extracting **frame 150 (`6.25s`)** yielded a razor-sharp waist-up portrait poster.
3. **Web delivery encoding:** Re-encode the `1456×2544` master with H.264 High (`yuv420p`), `+faststart`, and AAC 48 kHz stereo at `1080×1888` (~4.9 MB) so mobile browsers start playback instantly while preserving crisp detail.

---

## Step 4: Budget Strategy — Draft Free, Upscale Only Winners

A disciplined two-stage workflow keeps iteration costs predictable:

1. **Stage 1 — Composition & Timing Draft (Free Welcome Credits):** Test your Start/End frame pair on **MiniMax H3 Standard** (`50` credits for a 5-second First & Last Frame clip). New Google accounts on Generator AI Free receive **100 welcome credits** (valid 30 days, no credit card) plus **+5 daily check-in credits**, enough for two 5-second First & Last Frame drafts.
2. **Stage 2 — 2K Delivery Render:** Once timing and framing pass QA, switch to **MiniMax H3 Cloud 2K** (`236` credits for 9s First & Last Frame). Live server quotes are shown before submission, and confirmed failures or >30-minute timeouts refund 100% automatically.

---

## Try It Yourself

- Watch the live 9s 9:16 video + inspect Start/End keyframes: [generatoraifree.com/minimax-h3-video-generator#h3-real-case](https://generatoraifree.com/minimax-h3-video-generator#h3-real-case)
- Open First & Last Frame workflow: [generatoraifree.com/ai-first-and-last-frame-generator](https://generatoraifree.com/ai-first-and-last-frame-generator)
- Browse verified multi-model showcase examples: [generatoraifree.com/examples](https://generatoraifree.com/examples)
- Validate reference frames & shot budgets offline: [generatoraifree-shot-planner](https://github.com/cydiz/generatoraifree-shot-planner)
