# How We Built Stage 3 — Engineering Diary

## 1. Designing Friendly Walkers Without Breaking Targeting
The #1 bug in tower defense games with friendly NPCs is towers accidentally shooting the puppy.
We prevented that structurally by keeping **`walkers: WalkerInstance[]`** completely separate from **`enemies: EnemyInstance[]`**:
- Combat towers (`pickTarget`) *only* iterate `this.enemies`.
- Support towers (`forralt_bor`, `antler_puppy`) iterate `this.walkers` solely to **auto-greet** them!
- Canvas clicks check `findWalkerAt(x, y)` (generous `34px` radius!) *before* build pads or towers, so greeting moving friends feels crisp and forgiving.

## 2. Scaling Humor: 22 Dilemmas × 2 Languages × 3 Tones
That's **132 handcrafted prompts and 132+ reactions** in `src/data/dilemmas.ts`!
Because TypeScript enforces `LocalizedComedyLines` (`sitcom`, `spicy`, `absurdist` × `en`, `hu`), missing even a single Hungarian joke or effect label fails compilation before anything ships.

We also kept dilemma effects **fair & joyful**:
- Negative `sanityDelta` clamps to `>= 1` so a funny card choice never causes an unfair instant loss on 1 HP.
- Auto-wave countdown freezes while `activeDilemma` is open so you can take your time reading (and even toggle `EN | HU` or Comedy Mode mid-card!).

## 3. Recording Your Art Direction Decision
During Stage 2 review, you rightly noted our graphics are still low-poly vector placeholders and asked about AI-generated sprites & fancy UI.
Instead of interrupting the gameplay momentum blindly, we agreed on classic **greybox-first development** and inserted a dedicated **2-part Stage 7 (`v0.7.0-stage7`)**:
- **Part A**: Generate **4 distinct AI art-style demos** side-by-side so you can pick your favorite visually.
- **Part B**: Produce & wire the full transparent-cutout AI sprite pack, UI portraits/medallions, and map backdrops.

## 4. Verification Before Deploy
```bash
bun run build          # tsc --noEmit && vite build -> 995ms, zero errors!
node --check server.js
gcloud meta list-files-for-upload | grep -E "^dist/|^server\.js$|^package\.json$"
# Local smoke test: {"status":"ok","stage":3,"version":"0.3.0-stage3"}
```
