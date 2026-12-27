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
| **6** | `v0.6.0-stage6` | **Font Cleanup** (locked `Baloo 2 + Nunito`, removed temporary `Aa` font picker) + Unlimited Gameplay (**Endless Year 2+** w/ 8 rotating Chaos Modifiers & Best Wave record), **Procedural Festive Web Audio** (winter music-box loop + reactive SFX w/ `🎵`/`🔊` toggles), and downloadable/shareable **Holiday Survival Report Card** (Canvas PNG + copy summary, EN & HU). | **Shipping Now** |
| **7** | `v0.7.0-stage7` | **AI Visual & UI Overhaul (2-Part Stage)**: **Part A** = 4 distinct AI art-style demos for you to pick visually **+ TODO Brainstorm: Level Backgrounds & Smooth, Rounded Path Visuals** (how to render lush, organic rounded curves and blends at corners/turns regardless of how low-poly the underlying waypoint path is); **Part B** = full transparent-cutout AI sprite pack, fancy UI portraits/banners, illustrated map backdrops, and smooth rounded-path renderer! | Planned |
| **8** | `v0.8.0-stage8` | Google Cloud Persistence: Optional Google Sign-In (Firebase Auth, zero login wall), Firestore Enterprise Cloud Saves & Global Holiday Survivors Leaderboard, audited `firestore.rules` (>= 4/5). | Planned |
| **9** | `v1.0.0` | Final Polish & Release: Balance pass across all 10 stages & Endless, mobile/tablet UX polish, automated engine tests, final retrospective, `v1.0.0` GitHub Release & prod deploy. | Planned |

## Stage 7 GUI & GFX Brainstorm TODO (Added After Stage 5 Review)
- [ ] Generate **4 distinct AI art-style visual demos** first so the user can pick the look visually before full asset production.
- [ ] **Brainstorm level backgrounds**: how each of the 10 holiday stages (from *Premature Mall* to *Szilveszter Midnight Square*) should feel visually rich, layered, and festive while keeping towers/enemies readable on mobile & desktop.
- [ ] **Brainstorm smooth, rounded path visuals**: design a curve-smoothing rendering approach (e.g., Catmull-Rom / quadratic spline interpolation, rounded curb shoulders, snow-bank blending, textured cobblestones/carpets) so paths look organic and silky-smooth **no matter how low-poly the underlying waypoint corners and bends are** in the simulation data!
