# Architecture & Design Philosophy (Stage 6 Updated)

## 1. Clean 3-Layer Game Architecture
- **React UI (`src/components/`, `src/App.tsx`)**: TitleScreen w/ 10-stage World Calendar, Review Mode toggle, **Endless Year 2+** launcher & `🎵`/`🔊` audio toggles; GameHud w/ Endless Year pill, **Chaos Modifier chip**, `? Help`, audio toggles; non-obstructive `UnitInspectorBar`; mobile-friendly `TowerPanel`; `MiracleBar`; 5-tab `HelpModal`; `CreditCardModal`; `DilemmaModal`; `EndModal` w/ Survival Grade (`S+`–`D`), **Canvas PNG Report Card download**, clipboard summary share, and Endless continuation CTA.
- **Pure Simulation (`src/engine/GameEngine.ts`)**: Fixed-dt `tick()` with separate real-time decay for speech bubbles, barks, float texts, and banners. Supports **Endless Year 2+** (`startEndlessGame`, `continueIntoEndless`), rotating **8 Chaos Modifiers** (`src/data/endless.ts`) every 3 waves, multi-stage enemy remixes, rotating bosses every 5 waves, `localStorage` best wave tracking (`bejgli_best_endless_wave`), Stage 10 Midnight Countdown, and decoupled `SoundEventType` callbacks.
- **Procedural Audio (`src/audio/SoundEngine.ts`)**: Zero-asset Web Audio API synthesizer featuring a gentle winter music-box loop and throttled reactive SFX, with independent `musicEnabled` / `sfxEnabled` persistence (`localStorage`) and automatic `visibilitychange` suspension.
- **Renderer (`src/renderer/StorybookRenderer.ts`)**: Locked typography (`Baloo 2 + Nunito` — verified native `Ő ő Ű ű` glyphs), theme-dispatched backdrops for all 10 stages, silhouettes for all 28 enemy/boss types & 5 walkers, golden selection reticle, and Szilveszter Midnight Countdown badge.
- **Report Card Export (`src/utils/reportCard.ts`)**: Generates a crisp `900×520` Canvas PNG postcard (`Baloo 2 + Nunito`) with wax-seal Survival Grade, stats, active Chaos Modifier, comedy mode, and EN/HU copy summary.

## 2. Locked Typography Decision
- After testing 6 verified pairings on Android Vivaldi, the user locked **`Baloo 2 + Nunito`** as the permanent font stack and removed the temporary font picker UI. All other Google Fonts were dropped from `index.html` for faster mobile loads.

## 3. Stage 7 Visual Overhaul Brainstorm TODO (GUI + GFX)
Before generating the full AI sprite and backdrop pack in **Stage 7 (`v0.7.0-stage7`)**:
- Generate **4 distinct AI art-style demos** for visual selection.
- **Brainstorm level backgrounds**: layered festive scenes tailored to all 10 holiday stages with strong figure-ground contrast on phones and desktops.
- **Brainstorm smooth, rounded path visuals**: decouple **simulation waypoints** (clean low-poly segments used by enemy movement and pad-clearance math) from **rendered road geometry** (smooth quadratic/Catmull-Rom curves, rounded shoulders, textured surface patterns, and snow/rug edging) so every bend and corner looks lush and rounded regardless of waypoint resolution!
