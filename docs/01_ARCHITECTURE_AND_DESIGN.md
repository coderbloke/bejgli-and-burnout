# Architecture & Design Philosophy (Stage 3 Updated)

## 1. Clean 3-Layer Game Architecture

```
┌──────────────────────────────────────────────────────────┐
│  React UI Layer (src/components/, src/App.tsx)           │
│  TitleScreen, GameHud, MiracleBar, CreditCardModal,      │
│  DilemmaModal (EN/HU × 3 tones), TowerPanel, EndModal    │
└─────────────────────────▲────────────────────────────────┘
                          │ immutable GameSnapshot
┌─────────────────────────┴────────────────────────────────┐
│  Pure Simulation Engine (src/engine/GameEngine.ts)       │
│  Fixed-dt tick(), 8 towers w/ Tier-3 specs, Battery/WC!, │
│  Credit Card interest, Spirit/Miracles, 5 Friendly       │
│  Walkers (click/auto-greet, Cheer), 22 Dilemma Cards,    │
│  comic tower barks & wave fire-rate buffs.               │
└─────────────────────────┬────────────────────────────────┘
                          │ reads state directly at 60fps
┌─────────────────────────▼────────────────────────────────┐
│  Storybook Vector Renderer (src/renderer/Storybook...)   │
│  (Greybox vector art until Stage 7 AI Art Overhaul!)    │
│  Ready for drop-in transparent AI sprites & backdrops.   │
└──────────────────────────────────────────────────────────┘
```

## 2. Why Placeholder Vector Art Until Stage 7?
Classic indie game-dev workflow:
1. Build and balance **all gameplay loops, 10 stages, Endless mode, and audio** fast using lightweight vector placeholders (Stages 1–6).
2. Run **Stage 7A (Visual Demo Showcase)**: generate 4 distinct AI art-style demos so the user picks the winning look visually.
3. Run **Stage 7B (Production Asset Pass)**: generate cohesive transparent-cutout PNG sprites, illustrated map backdrops, and fancy UI cards in one style-locked batch!
Because rendering is isolated inside `StorybookRenderer.ts`, swapping vector shapes for animated AI PNG sprites won't touch `GameEngine.ts` or any game balance math.

## 3. Friendly Cute Walkers (`src/data/walkers.ts`)
- Stored in a **separate `walkers[]` array** so targeting logic (`this.enemies`) can *never* accidentally shoot them.
- **Input Priority**: `handleCanvasClick` checks generous `34px` walker hitboxes *before* build pads or towers, making clicking moving friends feel effortless.
- **Synergy**: `forralt_bor` and `antler_puppy` automatically greet passing Friendly Walkers entering their aura/comfort radius.
- **Gentle Risk/Reward**: Enemies bumping a walker lower `cheer` (`-26`); if `cheer` hits `0`, the friend politely slips home (zero Sanity penalty, just no Arrival Bonus!).

## 4. Data-Driven Holiday Dilemma System (`src/data/dilemmas.ts`)
- 22 unique cards across 6 themes (`economic`, `social`, `psychological`, `logistical`, `cute`, `culinary`).
- Every card supports **EN & HU** × **3 Comedy Modes** (`sitcom`, `spicy`, `absurdist`).
- Triggered automatically after clearing Waves `2, 4, 6, 8, 10, 12, 14` (pausing auto-wave timer until resolved).
- Choices apply clean typed `DilemmaEffect` payloads (budget, sanity clamped safely >= `1`, spirit, debt forgiveness, battery refill, next-wave fire-rate buff, bonus Friendly Walker spawn, or Miracle cooldown reduction).
- While a Dilemma card is open, players can still toggle **`EN | HU`** or **Comedy Mode** live and watch the card rewrite instantly!
