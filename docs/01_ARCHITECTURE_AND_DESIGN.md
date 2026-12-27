# Architecture & Design Philosophy (Stage 2 Updated)

This document explains *why* the codebase is structured the way it is—so you can follow how we build and scale the game cleanly across 8 stages without spaghetti code.

## 1. Clean 3-Layer Game Architecture

```
┌──────────────────────────────────────────────────────────┐
│  React UI Layer (src/components/, src/App.tsx)           │
│  TitleScreen, GameHud, MiracleBar, CreditCardModal,      │
│  TowerPanel (8 towers + Tier-3 specs), EndModal          │
└─────────────────────────▲────────────────────────────────┘
                          │ immutable GameSnapshot
┌─────────────────────────┴────────────────────────────────┐
│  Pure Simulation Engine (src/engine/GameEngine.ts)       │
│  Fixed-dt tick(), Social Battery burnout, Credit Card    │
│  interest, Holiday Spirit & 4 Miracles, 8 tower behaviors│
│  (splash, aura, pulse, income, chain, sniper, pierce,    │
│  barrage, lucky mark, caramel burn DoT, stun, silence).  │
└─────────────────────────┬────────────────────────────────┘
                          │ reads state directly at 60fps
┌─────────────────────────▼────────────────────────────────┐
│  Storybook Vector Renderer (src/renderer/Storybook...)   │
│  DPR-scaled HTML5 2D Canvas drawing all 8 tower sprites, │
│  battery bars, WC! burnout badges, frost & fireworks FX. │
└──────────────────────────────────────────────────────────┘
```

## 2. Multi-Language (`en` / `hu`) i18n Architecture (`src/i18n/`)

All user-facing text now flows through a strongly typed zero-dependency i18n layer:
- `src/i18n/types.ts` defines `Language = 'en' | 'hu'`, `LocalizedText = { en: string; hu: string }`, and `LocalizedComedyLines`.
- `src/i18n/translations.ts` holds UI strings (`t(lang, key)`), helper `loc(text, lang)`, `pickLocalizedLine()`, and safe `localStorage` persistence (`bejgli_lang`).
- TypeScript's `satisfies Record<string, LocalizedText>` guarantees **compile-time parity**—if we forget a Hungarian or English string anywhere, `tsc --noEmit` fails immediately!
- Switching `EN | HU` updates React UI, canvas badges, shop awnings, active tower quips, visible enemy speech bubbles, and end-screen copy **live without reloading**.

## 3. Interlocking Stage 2 Economy Loop

1. **Budget (`€`)**: Earned from soothing stressors, wave bonuses, early-wave calls, **Spreadsheet Elf** passive wave income, **Lucky Lentil** bonus marks, and **Secret Santa Jackpot**.
2. **Holiday Credit Card (`💳`)**: Borrow `+120€` or `+250€` up to `600€` max debt. At the end of each wave, compound interest (`15%` base, reduced by `-4%` / `-5%` / `-8%` per Spreadsheet Elf down to `3%` min) is deducted from Budget (unpaid amounts roll into debt!).
3. **Social Battery (`⚡`)**: Combat towers spend battery per shot. At `0%`, they enter ***"Hiding in the Bathroom" (`WC!`)*** burnout (`-50%` fire rate) until recharged to `40%+` by:
   - **Forralt Bor Stall** passive aura (and `Cozy Recharge Lounge` prevents burnout completely!)
   - **Antler Golden Retriever** cuddle pulses
   - **☕ Pep Talk (`15€`)** quick boost
   - **🤗 Unexpected Hug** Miracle (`+50%` to all towers)
   - Between-wave rest (`+25%` to all towers)
4. **Holiday Spirit (`✨ 0–100`)**: Earned from soothing stressors, **Lucky Lentil** marks, and **Antler Puppy** waves/pulses. Spent on **4 Miracle Ultimates** (`Q`, `W`, `E`, `R`).

## 4. All 8 Towers & Dual Tier-3 Specializations (`src/data/towers.ts`)
Each tower upgrades Lv. 1 → Lv. 2 → choice of **Tier-3A** or **Tier-3B**, allowing genuinely different strategies on every run (slow vs raw AoE, speed overdrive vs burnout immunity, income wizard vs stapler defender, chain count vs stun, sniper burst vs aura silence, piercing length vs caramel DoT, jackpot farming vs 3-shot barrage).

## 5. Production Hosting: Express + Cloud Run (`--no-build`)
- Vite compiles `src/` into `dist/` (~103 KB gzipped JS, ~3.2 KB gzipped CSS).
- `.gcloudignore` anchors all root-only rules (`/src/`, `/docs/`, `/index.html`, etc.) so `node_modules/` internals and `dist/index.html` are always uploaded cleanly.
- Pre-deploy verification checks `gcloud meta list-files-for-upload` and post-deploy checks `/api/health`, `/`, and both `/assets/*` bundles.
