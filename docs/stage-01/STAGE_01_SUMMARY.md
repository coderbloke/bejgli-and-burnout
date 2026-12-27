# Stage 1 Summary — Foundation & Playable Vertical Slice (`v0.1.0-stage1`)

## Live Links
- **Play Stage 1 Live**: https://bejgli-and-burnout-zn6bhkzwsa-ue.a.run.app
- **Health Endpoint**: https://bejgli-and-burnout-zn6bhkzwsa-ue.a.run.app/api/health
- **GitHub Repository**: https://github.com/coderbloke/bejgli-and-burnout
- **Git Tag**: https://github.com/coderbloke/bejgli-and-burnout/releases/tag/v0.1.0-stage1
- **Google Drive Dev Workspace**: https://drive.google.com/drive/folders/1FyzqRX6zXkknv8K6R4q_07qscBwP_qom
- **Google Cloud Project**: `bejgli-burnout-td` (region: `us-east1`)

## What Shipped in Stage 1
1. **Storybook Title Screen & 3 Selectable Comedy Modes** (switchable live mid-game!):
   - *Cozy Sitcom Satire* — warm & cheeky
   - *Spicy Adult Reality* — dry burnout & budget panic
   - *Absurdist Holiday Chaos* — unhinged cute cartoon logic
2. **Stage 1 Map — Early Nov: Premature Mall & Black Friday Lot**:
   - Crisp DPR-scaled 2D vector canvas (`960 × 600` logical space) with glowing mall storefronts, premature wreaths, blinking string lights, falling snow, drifting chimney smoke, and the Cozy Home Sanctuary.
   - Winding S-curve lane with **14 strategic build pads** and **15 balanced escalating waves**.
3. **3 Starter Towers (Lv. 1–3 upgrades, 75% sell refund)**:
   - **Granny's Bejgli Oven (`70€`, key `1`)** — splash AoE pastry bombs + Food-Coma slow.
   - **Forralt Bor Stall (`85€`, key `2`)** — warm mulled-wine support aura boosting nearby towers' fire rate & range.
   - **Tangled Fairy-Light Tesla (`95€`, key `3`)** — fast rainbow chain-lightning across 2–4 stressors.
4. **3 Regular Enemies + Wave 15 Boss**:
   - *Feral Black Friday Cart*, *Panic-Buying Shopper*, *Expired-Coupon Bargainer*.
   - **Wave 15 Boss: The Defrosting Christmas Pop Diva** — high HP, earworm speed aura (+35% speed to nearby enemies), dramatic Boss HP bar, and orbiting music notes.
5. **Controls & Feedback**:
   - Budget `€`, Sanity ❤️, Wave counter, Pause (`Space`), `1x` / `2x` / `3x` speed, Early-Call Wave bonus, comic speech bubbles, floating `€` popups, and Victory / Burnout summary modal.

## Stage 1 Review Checklist (What to Test!)
- [ ] Try all 3 **Comedy Modes** on the Title Screen and switch mid-wave via the HUD dropdown—do the speech bubbles and tower quips match your taste?
- [ ] Place a **Forralt Bor Stall** near a **Bejgli Oven** or **Fairy Tesla**—check the golden aura ring and boosted fire rate in the inspector.
- [ ] Test `1x`/`2x`/`3x` speed, Pause (`Space`), upgrading to Lv. 3, and selling for 75% refund.
- [ ] Reach **Wave 15** to fight *The Defrosting Christmas Pop Diva* (and notice the earworm speed aura!).
- [ ] Tell us: is the game **too easy / too hard**, is the **art/readability** cozy enough, and should we tweak any **humor or UI details** before Stage 2?

## Next Up: Stage 2 (`v0.2.0-stage2`)
- Per-tower **Social Battery** & *"Hiding in the Bathroom"* burnout mechanic
- **Holiday Credit Card** emergency loan with compound interest per wave
- **Holiday Spirit** resource & **4 Heartwarming Miracle Ultimates** (*Unexpected Hug*, *Silent Night*, *Secret Santa Jackpot*, *Szilveszter Fireworks*)
- **All 8 towers** with Tier-3 dual specializations (*Mákos Mega-Slow* vs *Diós Heavy Blast*, etc.)
