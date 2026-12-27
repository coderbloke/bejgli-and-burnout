# How We Built Stage 4 — Engineering Diary

## 1. Turning Player Feedback Into Structural Fixes
Your 4 Stage 3 review findings were super sharp, and every one exposed a clean architectural lesson:
1. **Unreadable Bubbles at `2x`/`3x` Speed**: Decrementing `speechTimer` with `simDt` meant jokes vanished in `< 1s` at `3x`! Moving bubble, bark, floating text, and banner timers to **real-world `dt`** (with opacity clamped at `1` until the final `0.7s`) made jokes relaxing to read at any game speed.
2. **Dilemma Context Leak**: In `dilemmas.ts`, `spicy` and `absurdist` prompts assumed the player had read `sitcom`. We audited all **22 cards × 3 tones × 2 languages (132 prompts)** so each stands 100% alone.
3. **Opaque Enemy Mechanics**: Players shouldn't have to guess what a *Lukewarm €9 Mulled Wine* or *Grand Krampus* does! Adding `description` & `perks` to `EnemyDef`/`WalkerDef` plus a **non-obstructive bottom `UnitInspectorBar`** keeps the canvas uncluttered while making tactics crystal clear.
4. **Onboarding Non-TD Players**: Adding a dedicated **4-tab `? Help` Cheat Sheet** powered by a separate `modalPaused` flag ensures checking help never ruins manual pause state.

## 2. Scaling to 5 Distinct Stages Cleanly
Rather than copying engine logic per level, `src/data/stages.ts` gained a compact `buildThemedWaves()` generator and declarative `StageTheme` / `EnemyDef` capability fields (`budgetDrainInterval`, `batteryDrainRadius`, `burnoutSpeedBonus`, `spawnMinionType`, `splitMinionType`, `slowResist`, `leakBudgetLoss`). Adding 4 new bosses and 7 new enemies took zero fragile special-case code!

## 3. Build & Deploy Verification
```bash
bun run build          # tsc --noEmit && vite build -> 1.29s, 48 modules, zero errors!
node --check server.js
gcloud meta list-files-for-upload | grep -E "^dist/|^server\.js$|^package\.json$"
# Local smoke test: {"status":"ok","stage":4,"version":"0.4.0-stage4"}
```
