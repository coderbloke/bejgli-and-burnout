# Bejgli & Burnout: Holiday Defense — Master 8-Stage Roadmap

Welcome to the engineering workspace for **Bejgli & Burnout: Holiday Defense** — a funny, sarcastic, cute, and genuinely heartwarming Central European Christmas-to-New-Year Tower Defense game built in 8 reviewable stages.

## Workspace Links
- **GitHub Repository**: https://github.com/coderbloke/bejgli-and-burnout
- **Google Drive Dev Workspace**: https://drive.google.com/drive/folders/1FyzqRX6zXkknv8K6R4q_07qscBwP_qom
- **Google Cloud Project**: `bejgli-burnout-td` (Standard GCP Project, region `us-east1`)
- **Cloud Run Service**: `bejgli-and-burnout`

## The 8-Stage Delivery Plan

Every stage ends with:
1. Build, typecheck, and smoke verification.
2. Live deployment to Google Cloud Run for your review.
3. Git commit + annotated Git tag pushed to GitHub.
4. Internal engineering notes, summary, and diary uploaded to Google Drive.
5. **Full stop** for your feedback before starting the next stage.

| Stage | Git Tag | Focus & Key Deliverables | Status |
|---|---|---|---|
| **1** | `v0.1.0-stage1` | Foundation + Playable Vertical Slice: Title Screen, 3 Comedy Modes, Stage 1 (*Premature Mall & Black Friday Lot*), 3 starter towers (Lv. 1–3), Budget & Sanity HUD, 3 regular enemies + Boss (*Defrosting Christmas Pop Diva*), 15 waves, 1x/2x/3x speed & pause. | **Shipping Now** |
| **2** | `v0.2.0-stage2` | Deep Holiday Economy: Per-tower **Social Battery** & bathroom burnout, **Holiday Credit Card** emergency loan w/ interest, **Holiday Spirit** & 4 Heartwarming Miracle Ultimates, all 8 towers w/ Tier-3 dual specializations. | Planned |
| **3** | `v0.3.0-stage3` | Positive & Narrative Mechanics: All 5 Friendly Cute Walkers (greeting/protection), 20+ Between-Wave **Holiday Dilemma Cards** (3 comedy modes each), dynamic 3-tone comedy speech bubbles. | Planned |
| **4** | `v0.4.0-stage4` | World Calendar Stage Select + Campaign Stages 2–5 (*Advent Market*, *Mikulás & Krampus Night*, *Office Mandatory Fun Party*, *Parcel Locker & Wrapping War*) with custom maps, hazards, enemies & bosses. | Planned |
| **5** | `v0.5.0-stage5` | Campaign Stages 6–10 (*Kitchen Bejgli Crack-Off*, *Tree-Trimming Panic*, *Xmas Eve Living Room*, *Twixmas Limbo*, *Szilveszter Midnight Square* with 10-to-0 countdown & fireworks finale). | Planned |
| **6** | `v0.6.0-stage6` | Unlimited Gameplay (**Endless Year 2+** w/ rotating Chaos Modifiers), Procedural Festive Web Audio (music-box loop + reactive SFX), shareable/downloadable **Holiday Survival Report Card**. | Planned |
| **7** | `v0.7.0-stage7` | Cloud Persistence & Social: Optional Google Sign-In (Firebase Auth, zero login wall), Firestore Enterprise Cloud Saves & Global Holiday Survivors Leaderboard, audited `firestore.rules` (>= 4/5). | Planned |
| **8** | `v1.0.0` | Final Polish & Release: Balance pass across all 10 stages & Endless, storybook visual juice, mobile/tablet UX polish, automated engine tests, final retrospective, `v1.0.0` GitHub Release & prod deploy. | Planned |

## How to Use This Workspace to Learn
- Browse each stage's subfolder in Google Drive (`stage-01-foundation/`, `stage-02-economy/`, etc.) to read:
  - `STAGE_XX_SUMMARY.md` — What changed, live URL, and a checklist of what to test.
  - `HOW_WE_BUILT_STAGE_XX.md` — Technical diary explaining architecture decisions, trade-offs, mistakes hit & fixed, and exact commands executed.
- In GitHub, compare any two tags (e.g. `v0.1.0-stage1...v0.2.0-stage2`) to see the exact code diff for each stage!
