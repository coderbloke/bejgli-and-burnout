# Architecture & Design Philosophy

This document explains *why* the codebase is structured the way it is—so you can follow how we build and scale the game cleanly across 8 stages without spaghetti code.

## 1. Core Architectural Principle: Separate Simulation, Rendering, and UI

In browser games, the most common trap is putting timers, HP math, and canvas drawing inside React components. That makes state hard to debug, causes janky frame rates, and breaks when adding new stages or automated tests.

We use a clean 3-layer separation:

```
┌──────────────────────────────────────────────────────────┐
│  React UI Layer (src/components/, src/App.tsx)           │
│  Title screen, HUD, Tower Panel, Boss bar, End Modal     │
│  Receives immutable GameSnapshot ~12x/sec + on events    │
└─────────────────────────▲────────────────────────────────┘
                          │ snapshots / commands
┌─────────────────────────┴────────────────────────────────┐
│  Pure Simulation Engine (src/engine/GameEngine.ts)       │
│  Fixed-dt tick(), wave spawning, targeting, projectiles, │
│  auras, slow debuffs, chain lightning, comedy quips.     │
│  Zero DOM / React / Canvas imports -> easy to test!      │
└─────────────────────────┬────────────────────────────────┘
                          │ reads state directly at 60fps
┌─────────────────────────▼────────────────────────────────┐
│  Storybook Vector Renderer (src/renderer/Storybook...)   │
│  DPR-scaled HTML5 2D Canvas drawing twilight mall scene, │
│  animated towers, enemies, comic bubbles, snow, arcs.    │
└──────────────────────────────────────────────────────────┘
```

### Why this pays off in Stages 2–8
- **Stage 2 (Social Battery & Credit Card)**: Pure math additions inside `GameEngine.ts` + new tower entries in `src/data/towers.ts`.
- **Stage 4–5 (Stages 2–10)**: Pure data entries in `src/data/stages.ts` + themed background helpers in `StorybookRenderer.ts`.
- **Stage 8 (Automated Tests)**: We can run `GameEngine` directly in Node/Bun without a browser to simulate waves and verify balance!

## 2. Data-Driven Comedy System (`src/data/comedy.ts`)

Every piece of humorous copy uses a `ComedyLines` object keyed by all three selectable tones:
- `sitcom` — **Cozy Sitcom Satire** (warm & cheeky)
- `spicy` — **Spicy Adult Reality** (dry burnout & wallet humor)
- `absurdist` — **Absurdist Holiday Chaos** (unhinged cute cartoon logic)

Because `GameEngine.setComedyMode(mode)` updates active towers, enemies, and end-screen messages immediately, players can switch humor flavor mid-wave and watch the entire game's personality transform in real time.

## 3. Logical Coordinates & DPR Scaling

The game world always runs on a fixed logical grid of **`960 × 600`** units regardless of screen size:
- Canvas CSS scales smoothly to fit any laptop or tablet viewport (`aspect-ratio: 960 / 600`).
- Rendering multiplies transforms by `devicePixelRatio` (capped at `2`) so lines, text, and snow stay razor-sharp on Retina displays.
- Click/hover coordinates map cleanly from screen pixels back to logical `(x, y)` using `getBoundingClientRect()`.

## 4. Production Hosting: Express + Cloud Run (`--no-build`)

Instead of shipping a heavy `Dockerfile` or complex build pipeline:
- Vite compiles `src/` into a tiny static bundle inside `dist/` (~296 KB uncompressed, ~87 KB gzipped).
- `server.js` (Express) serves `dist/` with a SPA fallback and provides `GET /api/health` (and later, authenticated backend endpoints in Stage 7).
- `.gcloudignore` excludes `src/`, `docs/`, `.git/`, and dev metadata while keeping `node_modules/`, `dist/`, `server.js`, and `package.json`.
- Cloud Run runs `npm start` (`node server.js`) directly on the `nodejs24` runtime base image using `$PORT` (default `8080`), binding to `0.0.0.0` in Cloud Run and `127.0.0.1` locally.

## 5. Folder Map (Stage 1)
```
bejgli-and-burnout/
├── .firebaserc                 # Links active Google Cloud project (bejgli-burnout-td)
├── .gcloudignore               # Keeps Cloud Run upload slim (~92 MB incl. node_modules)
├── .gitignore                  # Keeps repo clean (no node_modules / dist)
├── index.html                  # App entry & rounded storybook Google Fonts
├── package.json                # Dependencies & scripts (dev, build, start)
├── server.js                   # Express static + /api/health server
├── tsconfig.json               # Strict TypeScript settings
├── vite.config.ts              # Vite bundler config
├── docs/                       # Engineering roadmap, architecture & stage logs
└── src/
    ├── main.tsx                # React mount point
    ├── App.tsx                 # Wires RAF game loop, input, engine, renderer & UI
    ├── types/game.ts           # Shared TypeScript contracts
    ├── data/
    │   ├── comedy.ts           # 3 Comedy Modes & global quip banks
    │   ├── towers.ts           # Tower definitions (3 starters × 3 upgrade levels)
    │   ├── enemies.ts          # Enemy & Boss definitions
    │   └── stages.ts           # Stage 1 map geometry, 14 build pads & 15 waves
    ├── engine/GameEngine.ts    # Pure fixed-timestep simulation
    ├── renderer/StorybookRenderer.ts  # 2D vector illustration renderer
    ├── styles/theme.css        # Cozy parchment/pine/mulled-wine CSS theme
    └── components/
        ├── TitleScreen.tsx     # Comedy mode picker + Stage 1 launcher
        ├── GameHud.tsx         # Budget, Sanity, Wave, Speed, Pause, Send Wave
        ├── TowerPanel.tsx      # Build cards + Selected Tower inspector
        └── EndModal.tsx        # Victory / Burnout summary modal
```
