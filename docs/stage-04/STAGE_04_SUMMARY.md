# Stage 4 Summary — Review Fixes + Stages 2–5 & World Calendar (`v0.4.0-stage4`)

## Live Links
- **Play Stage 4 Live**: https://bejgli-and-burnout-zn6bhkzwsa-ue.a.run.app
- **Health Endpoint**: https://bejgli-and-burnout-zn6bhkzwsa-ue.a.run.app/api/health (`stage: 4, version: 0.4.0-stage4`)
- **GitHub Repository**: https://github.com/coderbloke/bejgli-and-burnout
- **Git Tag**: https://github.com/coderbloke/bejgli-and-burnout/releases/tag/v0.4.0-stage4
- **Google Drive Dev Workspace**: https://drive.google.com/drive/folders/1FyzqRX6zXkknv8K6R4q_07qscBwP_qom

## Part A: All 4 Stage 3 Review Fixes Shipped!
1. **`? Help` Cheat Sheet Modal (`H` / `?`, auto-pauses game)**:
   - Accessible from both the Title Screen and HUD (`❓ Help` / `❓ Súgó`).
   - 4 scannable EN/HU tabs: **TD 101** (for newcomers to tower defense!), **Resources** (Budget, Sanity, Social Battery / `WC!`, Credit Card, Spirit), **Stats & Perks** (every abbreviation & status icon explained), and **Friends & Keys**.
2. **All 22 Holiday Dilemma Cards Audited & Rewritten**:
   - Every single Comedy Mode (`sitcom`, `spicy`, `absurdist`) in both **EN & HU** now stands 100% on its own and clearly describes the real-life situation & details referenced by the choices (including *Umbrella in the Sleet* and all 21 other cards!).
3. **Clickable Enemies, Bosses & Friendly Walkers + Bottom Inspector Strip**:
   - Click any enemy, boss, or waving friend on the road to highlight them with a golden reticle.
   - Displays a compact, non-obstructive bar **below the canvas** (never blocking the road or pads!) with name, icon, kind badge, live HP/Cheer bar, funny EN/HU description, speed/reward/sanity stats, special perks, and active status tags (*Slowed, Frozen, Caramel Burn, Lucky Mark, Silenced, Boosted*).
4. **Longer, Real-Time Reading Time for All Text Bubbles**:
   - Decoupled enemy bubbles (`5.0–6.5s`), walker bubbles (`5.2s`), tower barks (`4.6s`), banners (`5.5–7.2s`), and floating texts from `2x`/`3x` simulation speed! They stay crisp and 100% readable until a gentle fade in the final `0.7s`.

## Part B: World Calendar Stage Select + Stages 2–5!
- **World Calendar Stage Select** on Title Screen (`localStorage` progression + **`🔓 Unlock all stages (Review mode)`** checkbox so you can jump straight into any stage to review!).
- **Victory Screen `Next Stage →` Button** that seamlessly advances you to the next holiday stage!
- **4 Brand-New Campaign Stages** (each with its own map layout, themed backdrop, 15 waves, unique enemies, and signature Boss):
  - **Stage 2 — Late Nov: Advent Market & Forralt Bor Maze** (*Selfie Tourist*, *Lukewarm €9 Mulled Wine* steals `-12€` on leak, Boss: **€18 Artisanal Spoon Vendor** draining `-8€` every 4s!)
  - **Stage 3 — Dec 5–6: Mikulás Boots & Krampus Night** (*Coal Imp* swarms, Boss: **Grand Krampus** punishing burned-out towers w/ `+30%` speed & summoning Coal Imps!)
  - **Stage 4 — Dec 12: Office "Mandatory Fun" Party** (*Small-Talk Coworker* draining Social Battery, *Regifted Mug* tank, Boss: **HR Karaoke Overlord** w/ massive battery-drain aura!)
  - **Stage 5 — Dec 18: Parcel Locker & Wrapping War** (*Tape-Armored Parcel* w/ 35% Slow Resistance, Boss: **400-Page Flat-Pack Manual** splitting into 5 *Mystery Extra Screws* at 50% HP and defeat!)

## Stage 4 Review Checklist
- [ ] Click **`❓ Help`** during a wave — confirm the game pauses cleanly and check all 4 EN/HU tabs.
- [ ] Click an enemy, boss, AND Friendly Walker on the path — inspect the bottom bar!
- [ ] Toggle **`2x`/`3x` speed** and verify speech bubbles & tower barks stay comfortably readable.
- [ ] Switch `sitcom` / `spicy` / `absurdist` inside a **Dilemma Card** — verify each mode tells the full story on its own.
- [ ] Check **`🔓 Unlock all stages (Review mode)`** on the Title Screen and peek at **Stages 2, 3, 4, and 5**!

## Next Up: Stage 5 (`v0.5.0-stage5`)
- **Campaign Stages 6–10** (*Kitchen Bejgli Crack-Off*, *Tree-Trimming Panic*, *Christmas Eve Living Room*, *Twixmas Limbo*, and **Szilveszter Midnight Square** with 10-to-0 countdown & fireworks finale!)
