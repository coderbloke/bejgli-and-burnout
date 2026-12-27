# How We Built Stage 2 — Engineering Diary

## 1. Adding Multi-Language (`EN` / `HU`) Without Pain
Because the user asked to add **English & Hungarian** support right in Stage 2, we built a **compile-time checked i18n layer** first (`src/i18n/types.ts` + `src/i18n/translations.ts`) *before* editing any tower, enemy, or UI component.

### Key Pattern: `satisfies Record<string, LocalizedText>`
```ts
export const UI_STRINGS = {
  gameTitle: { en: 'Bejgli & Burnout', hu: 'Bejgli és Kiégés' },
  // ...
} satisfies Record<string, LocalizedText>;
```
This gives us two superpowers at once:
1. Autocomplete for every translation key in `t(lang, '...')`.
2. Strict TypeScript errors if any key is missing either `en` or `hu`.

We also localized **idiomatic Hungarian humor** rather than literal word-for-word translation (e.g., *„November 2.? Még a sütőtökök sem hűltek ki!”*, *„Látta: 23:41. Válasz nincs.”*, *„A végzet FKERES-e!”*).

## 2. Scaling from 3 Towers to 8 Towers + 16 Tier-3 Specializations
We replaced the rigid Stage 1 tuple (`[L1, L2, L3]`) with a cleaner structure:
- `levels: [TowerLevelStats, TowerLevelStats]` (Lv. 1 & Lv. 2)
- `specs: [TowerLevelStats, TowerLevelStats]` (Tier-3A & Tier-3B)
- `getTowerStats(tower)` helper returns the active stats cleanly everywhere in the engine, renderer, and UI!

Instead of inventing 8 completely separate loops inside `GameEngine`, each tower maps cleanly onto reusable mechanics:
- **Aura** (`forralt_bor`, `spreadsheet_elf`)
- **Pulse** (`antler_puppy`)
- **Chain / Beam** (`fairy_lights`, `polite_smile`, `logistics_hub` stapler darts)
- **Arc Splash** (`bejgli_oven`, `lentil_mortar` w/ barrage & lucky mark)
- **Piercing Line** (`kurtos_cannon` w/ caramel burn DoT)

## 3. Interlocking Economy Mechanics
- **Social Battery**: Drains per shot on combat towers (`canBurnOut: true`), triggers `WC!` burnout at `0%` (`-50%` fire rate), recharges via support auras, puppy pulses, `Pep Talk`, `Unexpected Hug`, and wave rest.
- **Holiday Credit Card**: Emergency debt with wave-end compound interest dynamically reduced by every **Spreadsheet Elf** on the board (down to `3%` minimum).
- **Holiday Spirit & Miracles**: Four high-impact ultimates (`Q/W/E/R`) with independent cooldowns and crisp canvas feedback (expanding rings, frosted Silent Night overlay, Szilveszter firework starbursts).

## 4. Lessons Applied from Stage 1
Remember our two `.gcloudignore` bugs in Stage 1 (`src/` and `index.html` unanchored)?
In Stage 2, before deploying, we ran:
```bash
bun run build          # tsc --noEmit && vite build -> 1.08s, zero errors!
node --check server.js
gcloud meta list-files-for-upload | grep -E "^dist/|^server\.js$|^package\.json$"
```
Every single bundle (`dist/index.html`, `dist/assets/index-k7aQE9Pt.css`, `dist/assets/index-C10vmntI.js`) appeared cleanly on the first check, AND our local smoke check returned `{"status":"ok","stage":2,"version":"0.2.0-stage2"}`!
