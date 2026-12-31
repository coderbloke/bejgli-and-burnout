# Architecture & Design Philosophy (Stage 7 Updated)

## 1. Clean 3-Layer Game Architecture
- **React UI (`src/components/`, `src/App.tsx`, `src/styles/theme.css`)**:
  - `TitleScreen`: 10-stage World Calendar, Review Mode toggle, **4-style Art Style selector (A/C/G/H)**, Comedy Mode cards, Endless Year 2+ launcher, audio toggles, `? Help`.
  - `GameHud`: Endless Year pill, Chaos Modifier chip, **`⚙️` Settings modal trigger**, `? Help`, audio toggles, EN/HU toggle, speed/pause/send-wave.
  - `SettingsModal`: Auto-paused live switcher for **Art Style (A/C/G/H)**, Language, Music/SFX, and Comedy Mode.
  - `TowerPanel` & `HelpModal`: Crisp AI tower portrait PNGs (`SpriteManager.getTowerPortraitUrl`) with emoji fallback across compact cards, Build Preview, Inspector, and Help Towers tab.
  - **Option 3A Style-Synced UI Chrome**: `[data-art-style="storybook|diorama|folk|stained_glass"]` CSS token overrides transform backgrounds, panels, borders, shadows, buttons, HUD chips, and modals live while locking **`Baloo 2 + Nunito`** for native Hungarian `Ő ő Ű ű`.
- **Pure Simulation (`src/engine/GameEngine.ts`, `src/engine/pathSpline.ts`)**:
  - Fixed-dt `tick()`, real-time speech/banner decay, Endless Year 2+ with 8 rotating Chaos Modifiers, Stage 10 Midnight Countdown, `setArtStyle(style)` persistence (`bejgli_art_style`), and decoupled `SoundEventType` callbacks.
  - **Smooth Spline Sync (`src/engine/pathSpline.ts`)**: `buildSmoothPath(stage.path)` computes quadratic corner fillets (`cornerRadius = 42`) and uniform `10px` arc-length samples with unit tangents shared identically between enemy/walker movement and road rendering.
- **2.5D Multi-Style Renderer (`src/renderer/StorybookRenderer.ts`, `src/renderer/SpriteManager.ts`, `src/data/stageScenery.ts`, `src/data/artStyles.ts`)**:
  - **Layer 0**: Scene-authentic indoor/outdoor stage floors (`isOutdoor: false` on Stages 1, 4, 5, 6, 7, 8, 9; `true` on Stages 2, 3, 10) + style surface finishes.
  - **Layer 1**: 5-layer smooth spline road with tangent-aligned details + style-themed build pads (`stone`, `wood_slice`, `folk_disc`, `gold_medallion`).
  - **Layer 2**: Unified `footY` Y-sorted render queue interleaving scenery props (smart `0.68` foreground occlusion fade behind units/pads), Sanctuary, AI tower & walker cutouts, and style-adaptive enemies/bosses (with automatic Wave-2 AI sprite hook).
  - **Layer 3**: Overhead arches/garlands, projectiles, **outdoor-only snowfall**, Midnight Clock badge, floating text.
- **Procedural Audio (`src/audio/SoundEngine.ts`)**: Zero-asset Web Audio winter music-box loop + reactive SFX (`M` mute, `visibilitychange` suspend).
- **Style-Synced Report Card (`src/utils/reportCard.ts`)**: `900×520` Canvas PNG postcard adapting palette, border, and frame corners to the active art style (`storybook` / `diorama` / `folk` / `stained_glass`) plus EN/HU clipboard summary.

## 2. Reusable AI Sticker-Sheet Pipeline (`scripts/art-pipeline/`)
- `manifest.json`: Style prompt profiles (`storybook`, `diorama`, `folk`, `stained_glass`, `_template_new_style`), grid configs (`towers` 4×2, `walkers` 5×1, `bosses` 5×2 queued Wave 2), and status flags.
- `slice_sheet.py`: Pillow whitespace-valley finder, border BFS flood-fill alpha cutout (preserves interior whites), defringe pass, bottom-grounded RGBA PNG cropper, and checkerboard contact sheet previews.
- `.gcloudignore` keeps `/assets-work/` and `/scripts/` out of Cloud Run uploads while `public/assets/styles/` compiles into `dist/assets/styles/` and serves statically.
- Full walkthrough: `docs/stage-07/ART_STYLE_PIPELINE_GUIDE.md`.

## 3. Locked Typography Decision
- **`Baloo 2 + Nunito`** remains the permanent font stack across all 4 art styles (native Hungarian `Ő ő Ű ű` verified via TTF `cmap` inspection).
