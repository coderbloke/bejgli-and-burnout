# Reusable AI Art Style & Sticker-Sheet Pipeline Guide

This guide preserves the exact repeatable workflow used in **Stage 7** to generate, slice, verify, and ship **transparent AI sprite packs** for **Bejgli & Burnout: Holiday Defense** — so adding **Wave 2 (10 Bosses + regular creepers)** or **entirely new Art Styles** later takes minutes instead of starting from scratch.

---

## Folder Structure

| Path | Purpose | Committed to Git? | Uploaded to Cloud Run? |
| --- | --- | --- | --- |
| `scripts/art-pipeline/manifest.json` | Single source of truth for style prompts, grid layouts (`cols × rows`), asset IDs, and wave status | Yes | No (`/scripts/` in `.gcloudignore`) |
| `scripts/art-pipeline/slice_sheet.py` | Pure Python + Pillow whitespace-valley grid splitter, border BFS flood-fill alpha cutout, defringe pass, bottom-grounded cropper, and checkerboard preview generator | Yes | No |
| `assets-work/<style>/raw/<category>.jpg` | Raw AI-generated sticker sheets (`towers.jpg`, `walkers.jpg`, future `bosses.jpg`) | Yes (or Drive backup) | No (`/assets-work/` in `.gcloudignore`) |
| `assets-work/<style>/preview_<category>.png` | Visual QA contact sheets over a subtle checkerboard to catch background leaks or eroded whites | Yes (or Drive backup) | No |
| `public/assets/styles/<style>/<category>/<id>.png` | Production transparent RGBA PNG cutouts (~27–71 KB each) | Yes | Yes (built to `dist/assets/styles/`) |

> **Important `.gcloudignore` rule:** Keep `/assets-work/` and `/scripts/` root-anchored so raw sheets never bloat Cloud Run deploys, while `public/assets/styles/` compiles directly into `dist/assets/styles/` and serves statically.

---

## Current Wave Status (Stage 7 · `v0.7.1-stage7`)

| Style | Code | `towers` (8×) | `walkers` (5×) | `enemies_1` (9×) | `bosses` (10×) | `enemies_2` (9×) |
| --- | --- | --- | --- | --- | --- | --- |
| `storybook` (Watercolor Storybook) | **A** | **Done** (`8/8`) | **Done** (`5/5`) | **Done** (`9/9`) | Queued (quota reset ~4h19m) | Queued |
| `diorama` (Clay & Felt Diorama) | **C** | **Done** (`8/8`) | **Done** (`5/5`) | **Done** (`9/9`) | Queued (quota reset ~4h19m) | Queued |
| `folk` (Hungarian Folk Print) | **G** | **Done** (`8/8`) | **Done** (`5/5`) | **Done** (`9/9`) | Queued (quota reset ~4h19m) | Queued |
| `stained_glass` (Stained Glass & Gold) | **H** | **Done** (`8/8`) | **Done** (`5/5`) | **Done** (`9/9`) | Queued (quota reset ~4h19m) | Queued |

Total shipped so far: **88 crisp transparent AI PNG sprites** across 4 styles (`22` per style — all Towers, all Friendly Walkers, and all 9 Stages 1–5 enemies!). Full prompts for `bosses` and `enemies_2` are saved in `scripts/art-pipeline/manifest.json`, and per-sheet progress is tracked in [`IMAGE_GENERATION_TODO.md`](./IMAGE_GENERATION_TODO.md).

---

## How to Generate Wave 2 (10 Stage Bosses)

1. Open `scripts/art-pipeline/manifest.json` and read the `bosses` category (`cols: 5`, `rows: 2`, `size: 240`, `aspectRatio: "16:9"`, 10 IDs).
2. For each style (`storybook`, `diorama`, `folk`, `stained_glass`), combine:
   - `styles.<style>.promptStyle`
   - A 5×2 grid description of all 10 Stage Bosses with **strict isolation rules**:
     - *"Strict 5 columns by 2 rows grid layout, 10 separate isolated characters, generous pure solid #FFFFFF white empty margins between every character, ZERO grid lines, ZERO frames, ZERO text, ZERO labels, ZERO numbers, ZERO drop shadows touching borders."*
3. Save each generated image to `assets-work/<style>/raw/bosses.jpg`.
4. Slice it with `slice_sheet.py`:
   ```bash
   python3 scripts/art-pipeline/slice_sheet.py \
     --style storybook --category bosses \
     --tol-hard 28 --tol-soft 56
   ```
   *(For clay/snow styles like `diorama` containing white bases or snowy trim, use softer tolerances such as `--tol-hard 18 --tol-soft 36` so interior whites stay solid!)*
5. Visually inspect `assets-work/<style>/preview_bosses.png` to confirm zero clipped hats, zero background haloing, and crisp interior whites.
6. **Zero code changes needed!** `StorybookRenderer.ts` already calls `spriteManager.getSprite(style.id, 'bosses', enemy.type)` automatically and falls back cleanly to vector art if a file is missing.
7. Update `waves.bosses` to `"done"` in `manifest.json`, rebuild, verify, deploy, and tag!

---

## How to Add a Brand-New Art Style (e.g., Style `X`)

1. Copy `_template_new_style` inside `scripts/art-pipeline/manifest.json` under a new key (e.g. `papercraft`).
2. Generate `assets-work/<new_id>/raw/towers.jpg` and `walkers.jpg` (plus `bosses.jpg` if desired) using the same `slotPrompt` + your new `promptStyle` on pure `#FFFFFF` white.
3. Run `slice_sheet.py` for each category and visually inspect `preview_*.png`.
4. Add the new ID to `ArtStyleId` and `ART_STYLES` in `src/data/artStyles.ts`.
5. Add matching CSS variable overrides under `:root[data-art-style='<new_id>']` in `src/styles/theme.css` (keep `--font-display: 'Baloo 2'` and `--font-body: 'Nunito'` locked for native Hungarian `Ő ő Ű ű`!).
6. Add a style branch for the Report Card PNG palette in `src/utils/reportCard.ts` and style finish accents in `src/renderer/StorybookRenderer.ts`.
7. Rebuild, verify all sprites return `200`, deploy, and tag!

---

## Troubleshooting Tips

- **White snow/apron/beard got partially erased?** Lower tolerances: `--tol-hard 18 --tol-soft 36` (this fixed `diorama/towers/spreadsheet_elf.png` cleanly in Stage 7!).
- **Dark or tinted edge halo around cutout?** Raise `--tol-soft` slightly (e.g. from `44` to `60`) so the defringe pass softens semi-white perimeter pixels.
- **Grid splits sliced slightly through a wide hat or tray?** Check `raw/<category>.jpg` first; if objects sit too close, regenerate with *"generous wide pure white empty margins between every single object"*.
