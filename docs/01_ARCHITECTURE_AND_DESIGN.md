# Architecture & Design Philosophy (Stage 4 Updated)

## 1. Clean 3-Layer Game Architecture
- **React UI (`src/components/`, `src/App.tsx`)**: TitleScreen w/ World Calendar Stage Select (1–5) & Review Mode unlock toggle, GameHud w/ `? Help` button, non-obstructive `UnitInspectorBar` below canvas, `MiracleBar`, `TowerPanel`, `HelpModal` (4 tabs, auto-pause), `CreditCardModal`, `DilemmaModal`, `EndModal` w/ `Next Stage →`.
- **Pure Simulation (`src/engine/GameEngine.ts`)**: Fixed-dt `tick()` with **separate real-time decay** for speech bubbles, tower barks, floating texts, and banners (so `2x`/`3x` speed never flashes jokes away too quickly!). Supports `modalPaused` so opening `? Help` or `💳 Credit Card` freezes play without overwriting manual pause.
- **Renderer (`src/renderer/StorybookRenderer.ts`)**: Theme-dispatched backdrops (`mall`, `advent_market`, `krampus_village`, `office_party`, `parcel_hub`), custom silhouettes for all 15 enemy/boss types & 5 walkers, golden selection reticle, and smooth `0.7s` bubble fade-out tail.

## 2. Campaign Progression & Special Boss Framework
Instead of hardcoding boss logic inside huge `if/else` chains, `EnemyDef` carries declarative capability fields:
- `speedAuraRadius` / `speedAuraBonus` (*Pop Diva*)
- `budgetDrainInterval` / `budgetDrainAmount` (*€18 Wooden Spoon Vendor*)
- `burnoutSpeedBonus` / `spawnMinionType` (*Grand Krampus*)
- `batteryDrainRadius` / `batteryDrainPerSec` (*Small-Talk Coworker* & *HR Karaoke Overlord*)
- `slowResist` (*Tape-Armored Parcel* & *400-Page Manual*)
- `splitMinionType` / `splitCount` (*400-Page Flat-Pack Manual* splits at 50% HP and defeat!)
- `leakBudgetLoss` (*Lukewarm €9 Mulled Wine*)

Adding **Stages 6–10** in Stage 5 will reuse these exact same building blocks with zero hacks.

## 3. Standalone Multi-Tone Narrative Rule
Every Dilemma Card prompt (`sitcom`, `spicy`, `absurdist` × `EN`, `HU`) must stand completely on its own—explicitly naming the concrete situation, object, and stakes referenced by the answer choices. Audited and enforced across all 22 cards in Stage 4!
