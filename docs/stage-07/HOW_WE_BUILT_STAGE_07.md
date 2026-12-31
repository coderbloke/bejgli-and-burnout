# How We Built Stage 7 — Engineering Notes & Lessons Learned

This document records the technical workflow behind **Stage 7 (`v0.7.0-stage7`)** for the Google Drive learning workspace.

## 1. Two-Part Workflow (Brainstorm First, Build Second)
Instead of guessing one visual style for 10 stages, Stage 7 split into:
- **Part A (Visual Discovery)**: Generated 8 apples-to-apples AI style demos (`style_a`..`style_h`) covering Watercolor Storybook, Comic Toybox, Clay & Felt Diorama, Festive 3D, Cozy Pixel HD-2D, Papercraft Shadowbox, Hungarian Folk Print, and Stained Glass & Gold. User selected **A, C, G, H**, **Option 3A** (style-synced UI chrome), and **Strategy 3** (AI sticker sheets in waves with a reusable pipeline).
- **Part B (Implementation & Pipeline)**: Built a clean asset pipeline, generated/sliced Wave 1 (**52 sprites**), decoupled simulation waypoints from spline rendering, built true `footY` Z-indexing with foreground fade, and synced the entire React UI + Report Card PNG to all 4 themes.

## 2. Why Pure-Python + Pillow Slicing Beat Naive Cropping
- `scripts/art-pipeline/slice_sheet.py` locates whitespace valleys between objects instead of blindly chopping equal rectangles — preventing clipped antlers, trays, or hats when AI spacing varies slightly.
- Using **border BFS flood-fill** (instead of global color-key replacement) turns only the connected exterior white background transparent, protecting **interior whites** like aprons, snowmen, steam, glasses, and snow bases.
- **Lesson learned**: On `diorama/towers`, initial tolerances (`--tol-hard 38 --tol-soft 72`) slightly eroded the white snow base on `spreadsheet_elf`. Inspecting `preview_towers.png` immediately caught it; re-slicing with `--tol-hard 18 --tol-soft 36` restored crisp white bases while keeping clean alpha edges. Always inspect checkerboard contact previews!

## 3. Decoupling Waypoints from Curves (`src/engine/pathSpline.ts`)
- Simulation stage configs stay readable low-poly waypoint lists (`src/data/stages.ts`).
- `buildSmoothPath()` applies quadratic corner fillets (`cornerRadius = 42`, `12` samples/corner) and resamples at uniform `10px` arc length with unit tangents.
- Feeding the exact same `smoothPath.points` array into both `GameEngine` movement and `StorybookRenderer` guarantees units never cut corners or float off the painted road.

## 4. True 2.5D Depth Sorting & Indoor/Outdoor Authenticity
- Each stage explicitly declares `isOutdoor: boolean` in `src/data/stageScenery.ts` — eliminating the prototype bug of outdoor pine trees and falling snow inside malls, kitchens, or living rooms.
- A Python clearance check verified every prop sits `>= 44px` from build pads where needed.
- Sorting props, Sanctuary, towers, walkers, and enemies in a single `footY` queue creates authentic overlap, while fading tall foreground props to `0.68` opacity when a unit/pad is behind them keeps gameplay 100% readable.

## 5. Graceful Progressive Asset Architecture
- `SpriteManager` caches `/assets/styles/<style>/<category>/<id>.png` asynchronously and returns `null` when missing or still loading.
- This lets Wave 1 (towers + walkers) ship immediately with crisp AI art, lets enemies/bosses keep cohesive style-matched vector rendering for now, and automatically upgrades to Wave 2 AI boss sprites the moment PNGs drop into `public/assets/styles/<style>/bosses/`.
- `.gcloudignore` keeps `/assets-work/` and `/scripts/` out of Cloud Run uploads so only optimized `dist/assets/styles/` PNGs ship.
