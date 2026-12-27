# Bejgli & Burnout: Holiday Defense — Master 9-Stage Roadmap

Welcome to the engineering workspace for **Bejgli & Burnout: Holiday Defense** — a funny, sarcastic, cute, and genuinely heartwarming Central European Christmas-to-New-Year Tower Defense game with full **English & Hungarian (`en` / `hu`)** support!

## Workspace Links
- **Live Cloud Run App**: https://bejgli-and-burnout-zn6bhkzwsa-ue.a.run.app
- **GitHub Repository**: https://github.com/coderbloke/bejgli-and-burnout
- **Google Drive Dev Workspace**: https://drive.google.com/drive/folders/1FyzqRX6zXkknv8K6R4q_07qscBwP_qom
- **Google Cloud Project**: `bejgli-burnout-td` (Standard GCP Project, region `us-east1`)
- **Cloud Run Service**: `bejgli-and-burnout`

## The 9-Stage Delivery Plan

Every stage ends with:
1. Build, typecheck, upload manifest & smoke verification.
2. Live deployment to Google Cloud Run (verifying `/`, `/api/health`, and bundled JS/CSS!).
3. Git commit + annotated Git tag pushed to GitHub.
4. Internal engineering notes, summary, and diary uploaded to Google Drive.
5. **Full stop** for your feedback before starting the next stage.

| Stage | Git Tag | Focus & Key Deliverables | Status |
|---|---|---|---|
| **1** | `v0.1.0-stage1` / `v0.1.1-stage1` | Foundation + Playable Vertical Slice: Title Screen, 3 Comedy Modes, Stage 1 (*Premature Mall & Black Friday Lot*), 3 starter towers (Lv. 1–3), Budget & Sanity HUD, 3 regular enemies + Boss (*Defrosting Christmas Pop Diva*), 15 waves, 1x/2x/3x speed & pause. | **Done** |
| **2** | `v0.2.0-stage2` | **EN & HU Multi-Language** + Deep Holiday Economy: **Social Battery** & `WC!` burnout + Pep Talk, **Holiday Credit Card** loan w/ interest, **Holiday Spirit** & 4 Miracles (`Q/W/E/R`), all **8 towers** w/ Tier-3 dual specializations. | **Done** |
| **3** | `v0.3.0-stage3` | Positive & Narrative Mechanics (EN & HU): All **5 Friendly Cute Walkers** (click/auto-greet, Cheer protection, arrival bonuses), **22 Between-Wave Holiday Dilemma Cards** (3 comedy modes × EN/HU), dynamic **comic tower bark bubbles**. | **Shipping Now** |
| **4** | `v0.4.0-stage4` | World Calendar Stage Select + Campaign Stages 2–5 (*Advent Market*, *Mikulás & Krampus Night*, *Office Mandatory Fun*, *Parcel Locker & Wrapping War*) with custom maps, hazards, enemies & bosses (EN & HU). | Planned |
| **5** | `v0.5.0-stage5` | Campaign Stages 6–10 (*Kitchen Bejgli Crack-Off*, *Tree-Trimming Panic*, *Xmas Eve Living Room*, *Twixmas Limbo*, *Szilveszter Midnight Square* with 10-to-0 countdown & fireworks finale) (EN & HU). | Planned |
| **6** | `v0.6.0-stage6` | Unlimited Gameplay (**Endless Year 2+** w/ rotating Chaos Modifiers), Procedural Festive Web Audio (music-box loop + reactive SFX), shareable/downloadable **Holiday Survival Report Card** (EN & HU). | Planned |
| **7** | `v0.7.0-stage7` | **AI Visual & UI Overhaul (2-Part Stage)**: **Part A** generates **4 distinct AI art-style demos** (towers, enemies, map mood, UI cards) for you to choose visually; **Part B** produces & integrates the full transparent-cutout AI sprite pack, fancy UI portraits/banners, and illustrated map backdrops! | Planned |
| **8** | `v0.8.0-stage8` | Google Cloud Persistence: Optional Google Sign-In (Firebase Auth, zero login wall), Firestore Enterprise Cloud Saves & Global Holiday Survivors Leaderboard, audited `firestore.rules` (>= 4/5). | Planned |
| **9** | `v1.0.0` | Final Polish & Release: Balance pass across all 10 stages & Endless, mobile/tablet UX polish, automated engine tests, final retrospective, `v1.0.0` GitHub Release & prod deploy. | Planned |
