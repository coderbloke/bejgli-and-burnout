# Stage 7 Summary — 4 AI Art Styles (A/C/G/H), Option 3A Synced UI, 2.5D Biomes & Rounded Paths

**Version / Git Tag:** `v0.7.0-stage7`  
**Live Deployment:** https://bejgli-and-burnout-zn6bhkzwsa-ue.a.run.app  
**Health Check:** `GET /api/health` → `{ "status": "ok", "stage": 7, "version": "0.7.0-stage7" }`

## What Shipped in Stage 7

1. **4 Selectable Art Styles (Title Screen + Live `⚙️` Settings Modal)**
   - **A — Watercolor Storybook (`storybook`)**: Warm hand-painted gouache, soft ink outlines, cream parchment & burgundy accents.
   - **C — Clay & Felt Diorama (`diorama`)**: Tactile miniature clay & wool warmth, wood-slice build pads, walnut tabletop frame.
   - **G — Hungarian Folk Print (`folk`)**: 1960s *Magyar Népmesék*-inspired screenprint, bold vermilion & deep winter teal, unbleached linen paper & folk medallions.
   - **H — Stained Glass & Gold (`stained_glass`)**: Luminous cathedral sapphire glass panels, ruby/emerald accents, gleaming gold cloisonné borders & crisp readable ivory text.
   - Persisted automatically in `localStorage` (`bejgli_art_style`) and locked to **`Baloo 2 + Nunito`** for native Hungarian `Ő ő Ű ű` glyphs.

2. **Option 3A — Style-Synced UI Chrome**
   - Switching styles transforms **both** the 2.5D game Canvas **and** the entire React UI frame (Title Screen, HUD, Tower Cards, Build Preview, Unit Inspector, Miracle Bar, Help/Settings/Dilemma/Credit/End Modals, and even the downloaded `900×520` Canvas PNG **Survival Report Card**!).

3. **Wave-1 AI Sprite Pack (52/52 Transparent Cutouts) + Reusable Pipeline**
   - Generated & cleanly sliced **8 Hero Towers + 5 Friendly Walkers × 4 styles = 52 transparent RGBA PNGs** into `public/assets/styles/<style>/{towers,walkers}/`.
   - Rendered live on the Canvas **and** as crisp portraits inside `TowerPanel` (grid, Build Preview, Selected Inspector) and `HelpModal` (*Towers* tab), with clean emoji fallback on error.
   - Full pipeline preserved for Wave 2 (10 Stage Bosses + regular enemies) and any future styles: `scripts/art-pipeline/manifest.json`, `scripts/art-pipeline/slice_sheet.py`, `assets-work/` raw sheets + contact previews, and `docs/stage-07/ART_STYLE_PIPELINE_GUIDE.md`.

4. **Scene-Authentic Indoor/Outdoor 2.5D Biomes & True `footY` Z-Indexing**
   - Every stage's props strictly match its setting — **zero outdoor pine trees or snowstorms inside indoor stages** (Stages 1, 4, 5, 6, 7, 8, 9 are `isOutdoor: false`; Stages 2, 3, 10 are `isOutdoor: true`).
   - Unified `footY` Y-sorting interleaves scenery props, Sanctuary, AI towers, friendly walkers, and enemies/bosses so foreground props naturally sit *in front* of units and smoothly fade to `0.68` opacity when a unit or build pad passes behind them.
   - Overhead arches/garlands render on Layer 3 above actors.

5. **Silky Smooth Rounded Spline Paths (`src/engine/pathSpline.ts`)**
   - Low-poly simulation waypoints are corner-filleted (`cornerRadius = 42`, quadratic bends) and resampled at uniform `10px` arc length with unit tangents.
   - Both the 5-layer road renderer and enemy/walker movement follow the **exact same smoothed spline**, eliminating jagged turns and corner snapping.

## What to Review Right Now
- Switch between **A / C / G / H** on the Title Screen **and** mid-game using the new **`⚙️` Settings** button (auto-pauses while open!).
- Check **Stage 1 (*Premature Mall*, indoor)** vs **Stage 2 / 3 (outdoor)** vs **Stage 10 (*Szilveszter Midnight Square*, outdoor)** for scene-authentic props, indoor snow suppression, smooth rounded path curves, and foreground `footY` Z-indexing.
- Inspect the AI tower portraits in the right-hand **Holiday Arsenal**, **Build Preview**, **Selected Inspector**, and **`? Help → Towers`** tab.
- Test EN/HU toggle across styles and confirm crisp Hungarian `Ő ő Ű ű` readability — especially on the dark sapphire **Stained Glass & Gold (H)** theme.
- Complete or check a run to see the **style-synced PNG Survival Report Card**.

## Next Up (After Your Review)
- **Wave 2 AI Sprites (optional anytime)**: 10 Stage Bosses × 4 styles using `scripts/art-pipeline/manifest.json` + `slice_sheet.py` (hook already wired in `StorybookRenderer.ts`!).
- **Stage 8 (`v0.8.0-stage8`)**: Optional Google Sign-In (Firebase Auth, zero login wall), Firestore Enterprise Cloud Saves & Leaderboard, audited `firestore.rules`.
