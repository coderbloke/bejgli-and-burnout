# How We Built Stage 6 — Engineering Notes & Lessons Learned

## 1. Zero-Asset Procedural Festive Web Audio (`src/audio/SoundEngine.ts`)
Instead of shipping megabytes of MP3 files that slow mobile load times or fail to loop cleanly, we synthesized both the cozy winter music-box loop and all 15 reactive SFX directly with the Web Audio API:
- **Music Box Timbre**: Blending a `triangle` fundamental with a soft `sine` octave overtone (`0.25×` gain) through a fast-attack exponential decay creates a warm celesta/music-box bell feel at only ~`0.065` master gain.
- **Mobile Autoplay Compliance**: Browsers like Android Vivaldi block audio until a user gesture occurs. `unlock()` attaches one-time `pointerdown`/`keydown` listeners so audio starts gracefully on the very first tap.
- **Throttling at `3x` Speed**: During chaotic waves, rapid tower fire could cause overlapping oscillators to distort. A `THROTTLE_MS` map (`shot: 90ms`, `soothe: 75ms`, `sanity_hit: 140ms`) keeps every burst crisp and pleasant.

## 2. Two Seamless Entry Points for Endless Year 2+
Supporting both **direct launch (`startEndlessGame`)** from the Title Screen and **seamless continuation (`continueIntoEndless`)** after beating any stage makes Endless replayable both for quick Chaos Modifier sessions AND long-haul tower-defense empires. One subtle detail: `endlessIdx` tracks `this.wave` for direct starts vs `this.wave - this.stage.waves.length` for post-victory continuations, keeping HP scaling balanced in both flows.

## 3. Offscreen Canvas PNG Report Card (`src/utils/reportCard.ts`)
Generating the shareable postcard on an offscreen `900×520` `<canvas>` avoids adding any heavy HTML-to-image dependencies, works offline/client-side with zero backend cost, and uses our locked `Baloo 2 + Nunito` stack so Hungarian `Ő ő Ű ű` characters look sharp in exported PNGs.

## 4. Planning Stage 7 Ahead: Smooth Curves Over Low-Poly Waypoints
Recording the user's brainstorm TODO directly into `00_MASTER_ROADMAP.md` ensures we design **decoupled path rendering** in Stage 7: keeping clean low-poly waypoint segments for fast simulation & pad-clearance validation while rendering organic rounded curves (spline smoothing, curbs, snowdrifts, textures) on top!
