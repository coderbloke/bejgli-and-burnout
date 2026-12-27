# Architecture & Design Philosophy (Stage 5 Updated)

## 1. Clean 3-Layer Game Architecture
- **React UI (`src/components/`, `src/App.tsx`)**: TitleScreen w/ full 10-stage World Calendar & Review Mode unlock toggle, GameHud w/ `Aa Fonts` + `? Help`, non-obstructive `UnitInspectorBar` below canvas, mobile-friendly `TowerPanel` (includes tap-to-read **Build Preview Card** + Lv.2 upgrade summaries), `MiracleBar`, 5-tab `HelpModal` (includes 8-tower guide), live `FontShowcaseModal` (6 verified `ŐőŰű` pairings), `CreditCardModal`, `DilemmaModal`, `EndModal` w/ `00:00 Happy New Year!` finale celebration.
- **Pure Simulation (`src/engine/GameEngine.ts`)**: Fixed-dt `tick()` with separate real-time decay for speech bubbles, tower barks, floating texts, and banners. Adds `midnightCountdown` (linked to Stage 10 boss HP from 10→1, hitting `0` on victory) and continuous celebratory fireworks animation during Stage 10 victory.
- **Renderer (`src/renderer/StorybookRenderer.ts`)**: Dynamic font helpers reading the active preset from `src/data/fonts.ts` (`getActiveFontPreset()`), theme-dispatched backdrops for all **10 holiday stages** (`mall` → `szilveszter_square`), silhouettes for all **28 enemy/boss types** & **5 walkers**, golden selection reticle, and glowing Szilveszter Midnight Countdown clock badge.

## 2. Verified Hungarian (`ŐőŰű`) Typography System
- `src/data/fonts.ts` defines 6 Google Fonts pairings verified directly against TTF `cmap` tables (`U+0150`, `U+0151`, `U+0170`, `U+0171`), replacing `Fredoka` (which lacked native `ŐőŰű` glyphs).
- `applyFontPreset(id)` persists the user's choice in `localStorage` (`bejgli_font_preset`) and updates CSS custom properties (`--font-display`, `--font-body`) plus the Canvas renderer simultaneously!

## 3. Campaign Progression & Special Boss Framework (Stages 1–10)
All 10 stages reuse declarative `EnemyDef` capabilities with zero hacks:
- `speedAuraRadius` / `speedAuraBonus` (*Pop Diva*, *Baking Critic*, *Midnight Colossus*)
- `budgetDrainInterval` / `budgetDrainAmount` (*€18 Spoon Vendor*, *Lord Twixmas*)
- `burnoutSpeedBonus` (*Grand Krampus*, *Dinner Debate*)
- `batteryDrainRadius` / `batteryDrainPerSec` (*Small-Talk Coworker*, *HR Karaoke*, *Garland Knot*, *Nosy Relative*, *Leaning Pine*, *Dinner Debate*)
- `slowResist` (*Tape-Armored Parcel*, *Flat-Pack Manual*, *Garland Knot*, *Halászlé Pot*, *Time-Fog*, *Leaning Pine*, *Lord Twixmas*, *Midnight Colossus*)
- `spawnMinionType` / `splitMinionType` (*Krampus*, *Flat-Pack*, *Baking Critic*, *Leaning Pine*, *Dinner Debate*, *Lord Twixmas*, *Midnight Colossus*)
- `leakBudgetLoss` (*€9 Mulled Wine*, *Time-Fog*)

## 4. Clear, Standalone EN/HU Copy Rule
- Unified Hungarian Spirit terminology (`Ünnepi Varázs` / `Varázs`, explicitly tied to casting `Q/W/E/R` Miracles).
- Every tower's `role`, `summary` (Lv.1–3), and mobile Build Preview Card clearly states how it hurts enemies (or buffs allies) without relying on mouse-hover tooltips.
- Every Dilemma Card prompt stands completely on its own across all 3 comedy tones × 2 languages.
