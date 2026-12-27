# How We Built Stage 1 — Engineering Diary

This note walks through the exact sequence of actions, surprises, and fixes from Stage 1 so you can see how the workflow operates under the hood.

## 1. Environment & Cloud Setup
1. **Checked tools & credentials**: Verified `gcloud`, `gh` (GitHub CLI), `gdrive`, and `bun` (`v1.2.14`) were available.
2. **Tried Starter Tier first**: Attempted free Starter Tier provisioning twice (including after deleting the requested `jingle-hell-cocoa-2026` project). Both returned `CANNOT_CREATE_PROJECT` from Google Cloud's onboarding service.
3. **Standard GCP Project (BYOP) fallback**: With your confirmation, created `bejgli-burnout-td`:
   - *Small snag encountered & fixed*: GCP rejected `&` in `--name="Bejgli & Burnout Holiday TD"` with `INVALID_ARGUMENT`. Fixed immediately to `--name="Bejgli and Burnout Holiday TD"`.
   - Linked billing account `01532D-C0B7C5-F4E0B7` and verified `billingEnabled: true`.
   - Enabled `run.googleapis.com`.
   - Checked canonical preferred-region tag (unset -> defaulted to `us-east1`).
4. **GitHub & Drive Workspace**:
   - Created an Antigravity project workspace (`Bejgli & Burnout: Holiday Defense`) so GitHub repository creation could attach directly to project resources.
   - Created public repo `coderbloke/bejgli-and-burnout` and initialized local git branch `main`.
   - Created Google Drive folder `Bejgli & Burnout - Dev Workspace` and subfolder `stage-01-foundation`.
   - *Small snag encountered & fixed*: First Drive `mkdir` hit a transient `403 RATE_LIMIT_EXCEEDED` on the shared Drive API per-minute quota. We continued scaffolding first and retried a couple minutes later—succeeded cleanly!

## 2. Building the Playable Vertical Slice
We batched file writes by architectural layer rather than creating one tiny file per turn:
1. **Config & Server batch**: `.firebaserc`, `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `server.js`, `.gitignore`, `.gcloudignore`.
2. **Types & Data batch**: `types/game.ts`, `data/comedy.ts`, `data/towers.ts`, `data/enemies.ts`, `data/stages.ts`, and `engine/GameEngine.ts`.
3. **Renderer & UI batch**: `renderer/StorybookRenderer.ts`, `styles/theme.css`, `TitleScreen.tsx`, `GameHud.tsx`, `TowerPanel.tsx`, `EndModal.tsx`, `App.tsx`, and `main.tsx`.

## 3. Verification & Compiler Fixes Caught Early
Running strict TypeScript (`tsc --noEmit`) caught two real issues before anything ever hit the browser:
1. **Unused private field**: `pathSegmentLengths` in `GameEngine.ts` was computed but unused—removed to keep the simulation lean.
2. **Tuple index narrowing**: With `levels: [TowerLevelStats, TowerLevelStats, TowerLevelStats]`, TypeScript does not narrow `levels[level]` after `if (level < 3)`. Switched to `levels[level === 1 ? 1 : 2]` in both `TowerPanel.tsx` and `GameEngine.ts`.
3. **Minor string typo**: Trimmed a stray leading space in `'Impulse buy!'` inside `enemies.ts`.

### Exact Local Verification Commands Run
```bash
bun install
bun run build          # tsc --noEmit && vite build -> 822ms, dist/ = 296 KB
node --check server.js # syntax clean
du -sh node_modules dist
# Smoke test:
PORT=8080 node server.js &
curl -fsS http://localhost:8080/api/health
curl -fsS -I http://localhost:8080/
# (Immediately stopped test server afterward)
```

## 4. Cloud Run Deployment Approach
Deployed directly from local source using `--no-build --base-image=nodejs24 --run-upload`:
```bash
CLOUDSDK_CORE_INTERACTIVE_UX_STYLE=OFF gcloud alpha run deploy bejgli-and-burnout \
  --project="bejgli-burnout-td" --billing-project="bejgli-burnout-td" \
  --source . --no-build --base-image=nodejs24 --run-upload \
  --region="us-east1" --allow-unauthenticated \
  --labels=managed-by=antigravity --quiet
```
Because `bejgli-burnout-td` is a standard `BYOP` project, we did not force Starter-Tier-only caps (`--max=1 --no-cpu-boost`).

### Real Bug Caught & Fixed on First Deploy!
Our first Cloud Run revision exited with:
```
Error: Cannot find module '/workspace/node_modules/debug/src/index.js'
```
**Root cause**: `.gcloudignore` had an **unanchored** `src/` rule, which works like `.gitignore` and excluded *every* `src/` folder anywhere in the tree—including `node_modules/debug/src/` inside Express's dependencies!
**Fix**: Anchored the root folders with leading slashes (`/src/`, `/docs/`, `/scripts/`).

### Real Bug #2 Caught During User Review (`v0.1.1-stage1`)!
After the server booted and `/api/health` returned `200`, visiting `/` returned `404 Not Found` (`Error: ENOENT: no such file or directory, stat '/workspace/dist/index.html'`).
**Root cause**: The exact same unanchored `.gcloudignore` trap! Having `index.html` without a leading `/` excluded `dist/index.html` too.
**Fix**: Anchored *every* root-only entry (`/index.html`, `/tsconfig.json`, `/vite.config.ts`, `/README.md`, `/.git/`, `/.gitignore`) and verified the real upload manifest before deploying using:
```bash
gcloud meta list-files-for-upload | grep -E "^dist/|^server\.js$|^package\.json$"
```

## 5. Key Takeaways You Can Reuse
- Keep **game logic**, **canvas rendering**, and **UI controls** decoupled from Day 1.
- Prefer **data-driven definitions** (towers, enemies, waves, comedy lines) so new content requires data edits, not engine rewrites.
- Always run **strict typechecking** + a **local health smoke test** before deploying.
- Always **anchor root ignore patterns** (`/src/`, `/index.html`) in `.gcloudignore` AND run `gcloud meta list-files-for-upload` to double-check built artifacts are actually uploaded.
- Always smoke-check the live `/` HTML **and** its bundled JS/CSS assets after deploy—not just `/api/health`.
- Use **Git tags** (`v0.1.0-stage1`, `v0.1.1-stage1`) at every milestone so you can always inspect diffs or roll back cleanly.
