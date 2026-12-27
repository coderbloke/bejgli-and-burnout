# How We Built Stage 5 — Engineering Notes & Lessons Learned

## 1. Diagnosing Android Vivaldi's Missing Hungarian `ő` / `ű` Glyphs
Instead of guessing which Google Fonts support Hungarian double-acute characters (`Ő U+0150`, `ő U+0151`, `Ű U+0170`, `ű U+0171`), we built a tiny Python script that fetched the Google Fonts CSS with `?text=AŐőŰű` and parsed the binary **TrueType `cmap` table** directly (formats 4 and 12):
- **`Fredoka`** (our original display font) → **`❌ MISSING ŐőŰű`**! Android Vivaldi noticed the missing codepoints and fell back to a mismatched system font right inside words like *Bejglisütő*, *Főnök*, and *Kürtőskalács*.
- **`Sniglet`** → also **`❌ MISSING ŐőŰű`** (avoided!).
- **10+ candidates verified `✅ FULL ŐőŰű`**: `Nunito`, `Baloo 2`, `DynaPuff`, `Grandstander`, `Quicksand`, `Fraunces`, `Balsamiq Sans`, `Rubik`, `Shantell Sans`, and `Plus Jakarta Sans`.

Rather than forcing one subjective guess, we wired all 6 best pairings into a live **`FontShowcaseModal`** (`Aa`) backed by CSS custom properties (`--font-display`, `--font-body`) and a module-level Canvas helper (`getActiveFontPreset()`), so the user can visually compare them **on their actual Android Vivaldi device** and pick the winner!

## 2. Automated Pre-Release Quality Checks
- **Terminology Audit**: `grep -rnE "Fredoka|Lélek|Lelket|boát|BOÁT" index.html src/` returned **0 matches**.
- **Geometry Validator**: Wrote a Python segment-distance checker across all 10 stage layouts (`STAGE_1`–`STAGE_10`). It caught **two subtle bugs on `STAGE_8`** before we ever deployed: a sliced `.concat()` path crossing diagonally across the map, and two build pads within `<46px` of the road. Fixed immediately — all 10 stages now pass cleanly ending at `(965, 405)`.
- **UX Audit for Touch Devices**: Notice how `title="..."` hover tooltips never appear on Android phones! Adding an inline **Build Preview Card** in `TowerPanel.tsx` plus the 5th **Towers** tab in `HelpModal.tsx` ensures mobile players get 100% of the mechanical context on tap.

## 3. Declarative Bosses Made Stages 6–10 Fast & Bug-Free
Because Stage 4 modeled boss powers as declarative fields on `EnemyDef` (`speedAuraRadius`, `slowResist`, `batteryDrainPerSec`, `budgetDrainAmount`, `burnoutSpeedBonus`, `spawnMinionType`, `splitMinionType`), adding **5 new Stages, 8 new regular enemies, and 5 new Bosses** required almost zero changes to `GameEngine.ts` — we only added the bespoke **Szilveszter 10→0 Midnight Countdown** and continuous victory fireworks loop!
