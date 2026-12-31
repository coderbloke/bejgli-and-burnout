# Stage 7 Part A — AI Art-Style Demos & Visual Brainstorm

This document captures the 4 apples-to-apples AI art-style demos generated before **Stage 7 Part B** asset production, plus our structured brainstorm on **Level Backgrounds**, **Smooth Rounded Path Visuals** (for low-poly waypoint paths), and **UI/HUD Polish**.

## 1. The 4 AI Art-Style Demos
All 4 demos (`16:9`, no device frames, no UI chrome) were generated inside `stage-07-visual-overhaul/`:
- **`style_a_storybook_gouache_1798405290583.jpg`**: Cozy Central European Watercolor & Gouache Storybook (*Klaus* warmth, amber lantern glow, hand-painted brush textures, delicate ink lines).
- **`style_b_comic_toybox_1798405294269.jpg`**: Crisp Cartoon Toybox / Comic Vector (*Kingdom Rush* vibe, bold outlines, saturated festive palette, highest mobile readability).
- **`style_c_cozy_diorama_1798405289873.jpg`**: Handcrafted Claymation & Needle-Felted Wool Diorama (*Wallace & Gromit* miniature vibe, fuzzy wool puppy, cotton-wool steam, wood-slice pads).
- **`style_d_festive_3d_1798405293578.jpg`**: Stylized 3D Animated Feature / Cozy Isometric Toy Render (*Pixar/Nintendo* lighting, plump snowbanks, gold-rimmed circular stone defense pads).

## 2. Level Backgrounds Brainstorm (10 Stages)
- **Option 1 (Recommended) — Hybrid AI Scenery + Live Textured Spline Road**: AI-illustrated themed horizon scenery & hero landmark props per stage, paired with a live curve-smoothed road rendered from exact simulation coordinates (zero misalignment across all 10 paths & 150+ build pads, fast mobile load).
- **Option 2 — Full AI-Painted Map Backdrops**: One full painted map canvas per stage (highest single-painting unity, hardest exact pad/curve alignment, heaviest mobile downloads).
- **Option 3 — Painted Tileable Ground Textures + Transparent AI Props**: Seamless painted snow/cobble/parquet/kitchen/plaza tiles + dynamic transparent AI prop cutouts (lightest download, sharpest scaling, total layout flexibility).

## 3. Smooth, Rounded Path Visuals Brainstorm (Solving Low-Poly Corners!)
Keep clean low-poly waypoints in `src/data/stages.ts` for easy authoring and pad-clearance verification, then transform corners automatically via a **corner-fillet / Catmull-Rom spline sampler** at load time:
- **Option 1 (Recommended) — Synced Smooth Spline + Multi-Layer Organic Road**: Subdivide every bend into silky rounded curves (`~12–16` interpolated points per corner, uniform arc-length resampling), make enemies & walkers follow the **exact same curve**, and render 5 layered passes: ① soft snowbank/carpet rim shadow → ② rounded curb shoulder → ③ textured road fill → ④ tangent-aligned cobblestone/brick/plank stamps curving around bends → ⑤ cozy edge lanterns/bollards & subtle fairy lights!
- **Option 2 — Visual-Only Rounded Corners (Bezier Fillets)**: Smooth only the Canvas stroke while keeping straight-segment enemy movement (simplest, minor visual corner cutting by fast units).
- **Option 3 — Wide Feathered Ribbon + Overhead Holiday Arches**: Synced smooth spline from Option 1 plus feathered snow-blend edges and festive garland arches spanning key turns.

## 4. Matching UI & HUD Polish Ideas
- Illustrated portrait icons for all 8 towers, 10 bosses, and 5 friendly walkers (while keeping locked **`Baloo 2 + Nunito`** Hungarian-ready font stack!).
- Custom stylized build-pad medallions (stone rings, wooden slices, or brass rims).
- Consistent parchment/wood/festive framing that stays crisp on Android Vivaldi.

## Waiting on User Decisions
1. Art Style (**A**, **B**, **C**, **D**, or blend)
2. Level Backgrounds (**Option 1**, **2**, or **3**)
3. Smooth Rounded Path Visuals (**Option 1**, **2**, or **3**)
4. Any UI/HUD style details to include in **Stage 7 Part B**.
