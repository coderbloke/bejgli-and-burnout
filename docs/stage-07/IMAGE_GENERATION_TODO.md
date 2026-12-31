# AI Image Generation TODO Tracker — Bejgli & Burnout: Holiday Defense

Persistent checklist tracking every AI-generated sticker sheet and transparent cutout sprite across our **4 selectable art styles**: **A (`storybook`)**, **C (`diorama`)**, **G (`folk`)**, and **H (`stained_glass`)**.

- **Machine-Readable Prompts & Specs**: [`scripts/art-pipeline/manifest.json`](../../scripts/art-pipeline/manifest.json)
- **Slicing Script**: [`scripts/art-pipeline/slice_sheet.py`](../../scripts/art-pipeline/slice_sheet.py)
- **Pipeline Guide**: [`docs/stage-07/ART_STYLE_PIPELINE_GUIDE.md`](./ART_STYLE_PIPELINE_GUIDE.md)
- **Last Updated**: `2026-12-31` (`v0.7.1-stage7`, commit `fcec497`)

---

## Progress Dashboard

| Metric | Done | Remaining | Total | Progress |
| --- | :---: | :---: | :---: | :---: |
| **Sticker Sheets** | `12` | `8` | `20` | `60.0%` |
| **Cutout PNG Sprites** | `88` | `76` | `164` | `53.7%` |
| **Art Style Demos (Part A)** | `8` (`A`–`H`) | `0` | `8` | `100%` |

| Wave | Category | Grid / Aspect / Size | Sprites per Style | Status |
| --- | --- | --- | :---: | --- |
| **Wave 1A** | `towers` (8 Hero Towers) | `4×2` · `16:9` · `220px` | `8` | **Done** (`32/32`) |
| **Wave 1B** | `walkers` (5 Friendly Walkers) | `5×1` · `16:9` · `192px` | `5` | **Done** (`20/20`) |
| **Wave 3A** | `enemies_1` → `enemies/` (Stages 1–5) | `3×3` · `1:1` · `192px` | `9` | **Done** (`36/36`) |
| **Wave 2** | `bosses` (10 Stage Bosses) | `5×2` · `16:9` · `240px` | `10` | **Remaining** (`0/40`) |
| **Wave 3B** | `enemies_2` → `enemies/` (Stages 6–10) | `3×3` · `1:1` · `192px` | `9` | **Remaining** (`0/36`) |

---

## Completed Sheets (`12 / 20` — `88` Sprites Live)

### Wave 1A — 8 Hero Towers (`4×2`, `16:9`, `220px`)
IDs: `bejgli_oven`, `forralt_bor`, `antler_puppy`, `spreadsheet_elf`, `fairy_lights`, `polite_smile`, `kurtos_cannon`, `lentil_mortar`
- [x] **A — `storybook`** → `public/assets/styles/storybook/towers/` (`assets-work/storybook/preview_towers.png`)
- [x] **C — `diorama`** → `public/assets/styles/diorama/towers/` *(re-sliced `--tol-hard 18 --tol-soft 36` to preserve snow bases)* (`assets-work/diorama/preview_towers.png`)
- [x] **G — `folk`** → `public/assets/styles/folk/towers/` (`assets-work/folk/preview_towers.png`)
- [x] **H — `stained_glass`** → `public/assets/styles/stained_glass/towers/` (`assets-work/stained_glass/preview_towers.png`)

### Wave 1B — 5 Friendly Walkers (`5×1`, `16:9`, `192px`)
IDs: `stray_puppy`, `carolers`, `grandma_bejgli`, `mikulas_helper`, `chimney_sweep`
- [x] **A — `storybook`** → `public/assets/styles/storybook/walkers/` (`assets-work/storybook/preview_walkers.png`)
- [x] **C — `diorama`** → `public/assets/styles/diorama/walkers/` (`assets-work/diorama/preview_walkers.png`)
- [x] **G — `folk`** → `public/assets/styles/folk/walkers/` (`assets-work/folk/preview_walkers.png`)
- [x] **H — `stained_glass`** → `public/assets/styles/stained_glass/walkers/` (`assets-work/stained_glass/preview_walkers.png`)

### Wave 3A — 9 Stages 1–5 Regular Enemies (`3×3`, `1:1`, `192px`)
IDs: `feral_cart`, `early_shopper`, `coupon_karen`, `selfie_tourist`, `overpriced_gluhwein`, `coal_imp`, `smalltalk_coworker`, `secret_santa_mug`, `tangled_parcel`
- [x] **A — `storybook`** → `public/assets/styles/storybook/enemies/` (`--tol-hard 22 --tol-soft 44`) (`assets-work/storybook/preview_enemies_1.png`)
- [x] **C — `diorama`** → `public/assets/styles/diorama/enemies/` (`--tol-hard 24 --tol-soft 46`) (`assets-work/diorama/preview_enemies_1.png`)
- [x] **G — `folk`** → `public/assets/styles/folk/enemies/` (`--tol-hard 22 --tol-soft 44`) (`assets-work/folk/preview_enemies_1.png`)
- [x] **H — `stained_glass`** → `public/assets/styles/stained_glass/enemies/` (`--tol-hard 22 --tol-soft 44`) (`assets-work/stained_glass/preview_enemies_1.png`)

---

## Remaining Sheets (`8 / 20` — `76` Sprites Queued)

### Wave 2 — 10 Stage Bosses (`5×2`, `16:9`, `240px`) — `0 / 40`
IDs: `pop_diva_boss`, `wooden_spoon_boss`, `krampus_boss`, `hr_karaoke_boss`, `flatpack_boss`, `kitchen_critic_boss`, `tilting_tree_boss`, `family_debate_boss`, `twixmas_void_boss`, `midnight_clock_boss`
- [ ] **A — `storybook`** → raw `assets-work/storybook/raw/bosses.jpg`, out `public/assets/styles/storybook/bosses/`, preview `assets-work/storybook/preview_bosses.png` (`--tol-hard 22 --tol-soft 44`)
- [ ] **C — `diorama`** → raw `assets-work/diorama/raw/bosses.jpg`, out `public/assets/styles/diorama/bosses/`, preview `assets-work/diorama/preview_bosses.png` (`--tol-hard 18 --tol-soft 36`)
- [ ] **G — `folk`** → raw `assets-work/folk/raw/bosses.jpg`, out `public/assets/styles/folk/bosses/`, preview `assets-work/folk/preview_bosses.png` (`--tol-hard 22 --tol-soft 44`)
- [ ] **H — `stained_glass`** → raw `assets-work/stained_glass/raw/bosses.jpg`, out `public/assets/styles/stained_glass/bosses/`, preview `assets-work/stained_glass/preview_bosses.png` (`--tol-hard 22 --tol-soft 44`)

### Wave 3B — 9 Stages 6–10 Regular Enemies (`3×3`, `1:1`, `192px`) — `0 / 36`
IDs: `missing_screw`, `cracked_bejgli`, `burnt_cookie`, `tangled_garland`, `nosy_relative`, `cold_halaszle`, `calendar_fog`, `couch_leftover`, `champagne_cork`
- [ ] **A — `storybook`** → raw `assets-work/storybook/raw/enemies_2.jpg`, out `public/assets/styles/storybook/enemies/`, preview `assets-work/storybook/preview_enemies_2.png` (`--tol-hard 22 --tol-soft 44`)
- [ ] **C — `diorama`** → raw `assets-work/diorama/raw/enemies_2.jpg`, out `public/assets/styles/diorama/enemies/`, preview `assets-work/diorama/preview_enemies_2.png` (`--tol-hard 18 --tol-soft 36`)
- [ ] **G — `folk`** → raw `assets-work/folk/raw/enemies_2.jpg`, out `public/assets/styles/folk/enemies/`, preview `assets-work/folk/preview_enemies_2.png` (`--tol-hard 22 --tol-soft 44`)
- [ ] **H — `stained_glass`** → raw `assets-work/stained_glass/raw/enemies_2.jpg`, out `public/assets/styles/stained_glass/enemies/`, preview `assets-work/stained_glass/preview_enemies_2.png` (`--tol-hard 22 --tol-soft 44`)

---

## Resume Playbook (After Quota Reset)

1. Read `scripts/art-pipeline/manifest.json` — all `promptStyle` strings, `slotPrompt` descriptions, grid sizes, and IDs are already saved.
2. Generate **2 sheets per batch** (stop immediately on any `resource_exhausted` / quota error; never loop retries!).
   - Recommended order: **Wave 2 (`bosses`)** first (`storybook`, `diorama`, then `folk`, `stained_glass`), then **Wave 3B (`enemies_2`)** (`storybook`, `diorama`, then `folk`, `stained_glass`).
3. Slice each raw sheet into transparent PNGs using `slice_sheet.py`:
   ```bash
   # Example: Wave 2 bosses (storybook)
   BOSS_IDS="pop_diva_boss,wooden_spoon_boss,krampus_boss,hr_karaoke_boss,flatpack_boss,kitchen_critic_boss,tilting_tree_boss,family_debate_boss,twixmas_void_boss,midnight_clock_boss"
   python3 scripts/art-pipeline/slice_sheet.py \
     --style storybook --category bosses \
     --input assets-work/storybook/raw/bosses.jpg \
     --cols 5 --rows 2 --ids "$BOSS_IDS" --size 240 \
     --tol-hard 22 --tol-soft 44 \
     --out-dir public/assets/styles/storybook/bosses \
     --preview assets-work/storybook/preview_bosses.png

   # Example: Wave 3B enemies_2 (diorama — softer tolerance for snow/cream)
   ENEMY2_IDS="missing_screw,cracked_bejgli,burnt_cookie,tangled_garland,nosy_relative,cold_halaszle,calendar_fog,couch_leftover,champagne_cork"
   python3 scripts/art-pipeline/slice_sheet.py \
     --style diorama --category enemies_2 \
     --input assets-work/diorama/raw/enemies_2.jpg \
     --cols 3 --rows 3 --ids "$ENEMY2_IDS" --size 192 \
     --tol-hard 18 --tol-soft 36 \
     --out-dir public/assets/styles/diorama/enemies \
     --preview assets-work/diorama/preview_enemies_2.png
   ```
4. **Visually inspect every `assets-work/<style>/preview_*.png` checkerboard contact sheet** before shipping:
   - Interior whites (snow bases, aprons, steam, ceramic) eroded? Lower to `--tol-hard 18 --tol-soft 36`.
   - Light drop-shadow puddle left underneath? Try `--tol-hard 24 --tol-soft 46` (worked cleanly on `diorama/enemies_1`).
5. **No renderer code changes required!** `StorybookRenderer.ts` and `UnitInspectorBar.tsx` automatically load PNGs from `public/assets/styles/<style>/{bosses,enemies}/` and fall back gracefully while missing.
6. Check off completed boxes here, update `waves.*` statuses in `scripts/art-pipeline/manifest.json`, rebuild (`bun run build && node --check server.js`), verify `gcloud meta list-files-for-upload` shows `dist/assets/styles/` included and `0` `assets-work/` files, deploy to Cloud Run, push + tag, and mirror updated previews/docs to Google Drive!

---

## Optional Future Art Backlog
- [ ] **Add extra Art Styles** (e.g., *Cozy Pixel HD-2D*, *Papercraft Shadowbox*, *Comic Toybox*) using `_template_new_style` in `scripts/art-pipeline/manifest.json`.
- [ ] **Sanctuary / Home Base** illustrated AI cutouts (`1` per style, `4` total).
- [ ] **Iconic Stage Landmarks** (optional decorative cutouts for Stages 1–10).

---

## Quota History Log
- **2026-12-27**: Generated 7 of 8 Part A art-style demos (`A`, `B`, `C`, `D`, `E`, `F`, `H`); `style_g` paused on `gemini-nano-banana-3` quota (`~73h37m` cooldown).
- **2026-12-31**: Quota reset → generated **13 images** (`style_g` demo + 4 `towers` sheets + 4 `walkers` sheets + 4 `enemies_1` sheets = **88 production cutout PNGs**). Hit quota limit at Wave 2 `bosses` (`retry after ~4h19m`); stopped cleanly without retrying.
