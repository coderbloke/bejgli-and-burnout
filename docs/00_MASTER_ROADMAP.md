# Bejgli & Burnout: Holiday Defense — Master 9-Stage Roadmap

Welcome to the engineering workspace for **Bejgli & Burnout: Holiday Defense** — a funny, sarcastic, cute, and genuinely heartwarming Central European Christmas-to-New-Year Tower Defense game with full **English & Hungarian (`en` / `hu`)** support!

## Workspace Links
- **Live Cloud Run App**: https://bejgli-and-burnout-zn6bhkzwsa-ue.a.run.app
- **GitHub Repository**: https://github.com/coderbloke/bejgli-and-burnout
- **Google Drive Dev Workspace**: https://drive.google.com/drive/folders/1FyzqRX6zXkknv8K6R4q_07qscBwP_qom
- **Google Cloud Project**: `bejgli-burnout-td` (Standard GCP Project, region `us-east1`)
- **Cloud Run Service**: `bejgli-and-burnout`

## The 9-Stage Delivery Plan

| Stage | Git Tag | Focus & Key Deliverables | Status |
|---|---|---|---|
| **1** | `v0.1.0` / `v0.1.1` | Foundation + Playable Vertical Slice: Title Screen, 3 Comedy Modes, Stage 1 (*Premature Mall*), 3 starter towers, Budget/Sanity, 15 waves + Pop Diva Boss. | **Done** |
| **2** | `v0.2.0-stage2` | **EN & HU Multi-Language** + Deep Economy: **Social Battery** & `WC!` burnout + Pep Talk, **Holiday Credit Card** loan, **Holiday Spirit** & 4 Miracles (`Q/W/E/R`), all **8 towers** w/ Tier-3 dual specializations. | **Done** |
| **3** | `v0.3.0-stage3` | Positive & Narrative Mechanics: All **5 Friendly Cute Walkers**, **22 Between-Wave Holiday Dilemma Cards** (EN/HU × 3 tones), comic **tower bark bubbles**. | **Done** |
| **4** | `v0.4.0-stage4` | **Stage 3 Review Fixes** (`?` Help Cheat Sheet, all 22 Dilemmas standalone audit, clickable Enemy/Walker Inspector Bar, real-time speech bubble durations) + **World Calendar Stage Select & Campaign Stages 2–5** w/ 4 new Stage Bosses & 7 new enemies. | **Done** |
| **5** | `v0.5.0-stage5` | **Stage 4 Review Fixes** (verified native Hungarian `ŐőŰű` typography — locked **`Baloo 2 + Nunito`**, unified `Ünnepi Varázs` terminology, crystal-clear EN/HU tower descriptions, mobile Build Preview Card, 5-tab Help modal w/ 8-tower guide) + **Campaign Stages 6–10** (*Kitchen Bejgli Crack-Off* → *Szilveszter Midnight Square* 10→0 countdown & fireworks finale!). | **Done** |
| **6** | `v0.6.0-stage6` | **Font Cleanup** (locked `Baloo 2 + Nunito`, removed temporary `Aa` font picker) + Unlimited Gameplay (**Endless Year 2+** w/ 8 rotating Chaos Modifiers & Best Wave record), **Procedural Festive Web Audio** (winter music-box loop + reactive SFX w/ `🎵`/`🔊` toggles), and downloadable/shareable **Holiday Survival Report Card** (Canvas PNG + copy summary, EN & HU). | **Done** |
| **7** | `v0.7.1-stage7` | **AI Visual & UI Overhaul (88/164 AI Sprites Live!)**: **4 selectable AI art styles** (**A** Watercolor Storybook, **C** Clay & Felt Diorama, **G** Hungarian Folk Print, **H** Stained Glass & Gold) on Title, **direct 1-tap `🎨` HUD dropdown**, and live auto-paused `⚙️` Settings modal; **Option 3A style-synced UI chrome + Report Card**; **88 transparent AI cutouts** (8 towers + 5 walkers + **9 Stages 1–5 enemies** × 4 styles) w/ AI portraits in Arsenal, Help & **Unit Inspector**; **scene-authentic indoor/outdoor 2.5D biomes w/ `footY` Z-indexing & fade**; **smooth rounded spline paths**. *(Remaining: 10 Bosses + 9 Stages 6–10 enemies queued after ~4h19m image quota reset!)* | **Shipping Now** |
| **8** | `v0.8.0-stage8` | Google Cloud Persistence: Optional Google Sign-In (Firebase Auth, zero login wall), Firestore Enterprise Cloud Saves & Global Holiday Survivors Leaderboard, audited `firestore.rules` (>= 4/5). | Planned |
| **9** | `v1.0.0` | Final Polish & Release: Balance pass across all 10 stages & Endless, mobile/tablet UX polish, automated engine tests, final retrospective, `v1.0.0` GitHub Release & prod deploy. | Planned |

## Stage 7 GUI & GFX Checklist
- [x] Generate **8 apples-to-apples AI art-style demos** (`A`–`H`) → user selected **A, C, G, H**.
- [x] **Scene-authentic level backgrounds**: indoor/outdoor biomes matching every stage (no trees/snow inside indoor malls/kitchens/homes) + `footY` Z-indexing & foreground fade.
- [x] **Smooth, rounded path visuals**: quadratic corner-filleted, uniformly resampled splines shared by renderer and enemy/walker movement.
- [x] **Direct mid-game `🎨` Art Style selector** right in the gameplay HUD (plus auto-paused `⚙️` Settings modal & Title Screen).
- [x] **Wave 1 + Wave 3A AI sticker sheets**: **88/88** transparent PNG cutouts (`8` towers + `5` walkers + `9` Stages 1–5 enemies × `4` styles).
- [ ] *(Queued after ~4h19m quota reset)*: Wave 2 (`10` Bosses × `4` styles) + Wave 3B (`9` Stages 6–10 enemies × `4` styles) — tracked in [`docs/stage-07/IMAGE_GENERATION_TODO.md`](./stage-07/IMAGE_GENERATION_TODO.md) and `scripts/art-pipeline/manifest.json`.
