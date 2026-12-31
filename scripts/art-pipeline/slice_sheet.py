#!/usr/bin/env python3
"""Reusable AI sticker-sheet slicer for Bejgli & Burnout: Holiday Defense.

Takes a packed AI-generated sticker sheet on a solid light background (e.g. #FFFFFF),
finds the cleanest whitespace cut valleys near nominal grid divisions, removes ONLY
the exterior backdrop via border BFS flood-fill (preserving interior whites like snow,
steam, glasses, and ceramic!), tight-crops each sprite, pads & centers it into a
square transparent RGBA PNG, and writes a checkerboard verification contact sheet.
"""

from __future__ import annotations

import argparse
import os
from collections import deque
from pathlib import Path
from typing import List, Tuple

from PIL import Image, ImageDraw


def find_split_positions(
    img: Image.Image,
    count: int,
    axis: str,
    bg_rgb: Tuple[int, int, int],
    search_ratio: float = 0.08,
) -> List[int]:
    """Find best low-ink whitespace split lines along x (cols) or y (rows)."""
    w, h = img.size
    rgb = img.convert("RGB")
    px = rgb.load()
    length = w if axis == "x" else h
    cross = h if axis == "x" else w

    splits = [0]
    for i in range(1, count):
        nominal = int(round(length * i / count))
        margin = max(8, int(length * search_ratio))
        lo = max(splits[-1] + 20, nominal - margin)
        hi = min(length - 20, nominal + margin)

        best_pos = nominal
        best_score = float("inf")
        for pos in range(lo, hi + 1):
            ink = 0
            # Sample every 3 pixels along cross-axis for speed
            for c in range(0, cross, 3):
                r, g, b = px[pos, c] if axis == "x" else px[c, pos]
                dist = abs(r - bg_rgb[0]) + abs(g - bg_rgb[1]) + abs(b - bg_rgb[2])
                if dist > 48:
                    ink += 1
            # Slight tie-break preference toward nominal center
            penalty = ink + abs(pos - nominal) * 0.02
            if penalty < best_score:
                best_score = penalty
                best_pos = pos
        splits.append(best_pos)
    splits.append(length)
    return splits


def sample_border_bg(img: Image.Image) -> Tuple[int, int, int]:
    """Estimate background RGB from the median of the cell's border pixels."""
    rgb = img.convert("RGB")
    w, h = rgb.size
    px = rgb.load()
    samples: List[Tuple[int, int, int]] = []
    step_x = max(1, w // 24)
    step_y = max(1, h // 24)
    for x in range(0, w, step_x):
        samples.append(px[x, 0])
        samples.append(px[x, h - 1])
    for y in range(0, h, step_y):
        samples.append(px[0, y])
        samples.append(px[w - 1, y])
    samples_r = sorted(s[0] for s in samples)
    samples_g = sorted(s[1] for s in samples)
    samples_b = sorted(s[2] for s in samples)
    mid = len(samples) // 2
    return (samples_r[mid], samples_g[mid], samples_b[mid])


def remove_exterior_bg(
    cell: Image.Image,
    bg_rgb: Tuple[int, int, int],
    tol_hard: float = 38.0,
    tol_soft: float = 68.0,
) -> Image.Image:
    """Border BFS flood-fill alpha removal keeping interior whites intact."""
    rgba = cell.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    def color_dist(x: int, y: int) -> float:
        r, g, b, _ = px[x, y]
        dr = r - bg_rgb[0]
        dg = g - bg_rgb[1]
        db = b - bg_rgb[2]
        return (dr * dr + dg * dg + db * db) ** 0.5

    visited = bytearray(w * h)
    q: deque[Tuple[int, int]] = deque()

    def enqueue_if_bg(x: int, y: int) -> None:
        idx = y * w + x
        if visited[idx]:
            return
        d = color_dist(x, y)
        if d <= tol_soft:
            visited[idx] = 1
            q.append((x, y))

    for x in range(w):
        enqueue_if_bg(x, 0)
        enqueue_if_bg(x, h - 1)
    for y in range(h):
        enqueue_if_bg(0, y)
        enqueue_if_bg(w - 1, y)

    while q:
        x, y = q.popleft()
        d = color_dist(x, y)
        r, g, b, a = px[x, y]
        if d <= tol_hard:
            px[x, y] = (r, g, b, 0)
            # Expand flood only through hard/near-bg pixels so outlines stop the fill
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h:
                    nidx = ny * w + nx
                    if not visited[nidx]:
                        nd = color_dist(nx, ny)
                        if nd <= tol_soft:
                            visited[nidx] = 1
                            q.append((nx, ny))
        else:
            # Smooth anti-aliased fringe pixel — do NOT expand deeper inside art
            frac = (d - tol_hard) / max(1.0, (tol_soft - tol_hard))
            new_a = int(max(0, min(255, round(a * frac))))
            px[x, y] = (r, g, b, new_a)

    # Second subtle edge defringe pass for any trapped bright halo pixels adjacent to alpha==0
    to_soften: List[Tuple[int, int, int]] = []
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            d = color_dist(x, y)
            if d <= tol_hard * 1.15:
                if (
                    px[x - 1, y][3] == 0
                    or px[x + 1, y][3] == 0
                    or px[x, y - 1][3] == 0
                    or px[x, y + 1][3] == 0
                ):
                    to_soften.append((x, y, int(a * 0.25)))
    for x, y, na in to_soften:
        r, g, b, _ = px[x, y]
        px[x, y] = (r, g, b, na)

    return rgba


def crop_and_center(rgba: Image.Image, target_size: int, pad_ratio: float = 0.06) -> Image.Image:
    """Tight-crop to non-transparent bbox (ignoring stray 1px noise) and center into square."""
    alpha = rgba.split()[3]
    # Threshold faint 1-alpha specks so bounding box stays tight
    mask = alpha.point(lambda a: 255 if a > 18 else 0)
    bbox = mask.getbbox()
    if not bbox:
        return Image.new("RGBA", (target_size, target_size), (0, 0, 0, 0))

    cropped = rgba.crop(bbox)
    cw, ch = cropped.size
    inner = max(16, int(target_size * (1.0 - pad_ratio * 2)))
    scale = min(inner / max(1, cw), inner / max(1, ch))
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (target_size, target_size), (0, 0, 0, 0))
    ox = (target_size - nw) // 2
    oy = target_size - nh - int(target_size * pad_ratio * 0.75)  # Slight bottom grounding!
    oy = max(0, min(target_size - nh, oy))
    canvas.paste(resized, (ox, oy), resized)
    return canvas


def build_contact_sheet(
    sprites: List[Tuple[str, Image.Image]],
    cols: int,
    rows: int,
    cell_size: int,
    out_path: Path,
) -> None:
    """Draw a checkerboard verification preview sheet with labels."""
    pad = 14
    label_h = 22
    w = cols * (cell_size + pad) + pad
    h = rows * (cell_size + label_h + pad) + pad
    sheet = Image.new("RGB", (w, h), (42, 48, 56))
    draw = ImageDraw.Draw(sheet)

    tile = 16
    for idx, (sprite_id, sprite) in enumerate(sprites):
        col = idx % cols
        row = idx // cols
        x0 = pad + col * (cell_size + pad)
        y0 = pad + row * (cell_size + label_h + pad)
        # Checkerboard transparency backing
        for ty in range(0, cell_size, tile):
            for tx in range(0, cell_size, tile):
                c = (210, 214, 220) if ((tx // tile) + (ty // tile)) % 2 == 0 else (164, 170, 180)
                draw.rectangle(
                    [x0 + tx, y0 + ty, x0 + min(tx + tile, cell_size) - 1, y0 + min(ty + tile, cell_size) - 1],
                    fill=c,
                )
        sheet.paste(sprite, (x0, y0), sprite)
        draw.text((x0 + 4, y0 + cell_size + 4), sprite_id, fill=(255, 244, 214))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Slice packed AI sticker sheet into transparent PNG sprites.")
    parser.add_argument("--style", required=True)
    parser.add_argument("--category", required=True)
    parser.add_argument("--input", required=True)
    parser.add_argument("--cols", type=int, required=True)
    parser.add_argument("--rows", type=int, required=True)
    parser.add_argument("--ids", required=True, help="Comma-separated list of sprite IDs (row-major)")
    parser.add_argument("--size", type=int, default=220)
    parser.add_argument("--tol-hard", type=float, default=38.0)
    parser.add_argument("--tol-soft", type=float, default=72.0)
    parser.add_argument("--out-dir", required=True)
    parser.add_argument("--preview", required=True)
    args = parser.parse_args()

    ids = [s.strip() for s in args.ids.split(",") if s.strip()]
    expected = args.cols * args.rows
    if len(ids) != expected:
        raise SystemExit(f"Expected {expected} IDs for {args.cols}x{args.rows}, got {len(ids)}")

    img = Image.open(args.input).convert("RGB")
    bg_rgb = sample_border_bg(img)
    xs = find_split_positions(img, args.cols, "x", bg_rgb)
    ys = find_split_positions(img, args.rows, "y", bg_rgb)

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    results: List[Tuple[str, Image.Image]] = []
    for r in range(args.rows):
        for c in range(args.cols):
            idx = r * args.cols + c
            sprite_id = ids[idx]
            cell = img.crop((xs[c], ys[r], xs[c + 1], ys[r + 1]))
            cell_bg = sample_border_bg(cell)
            rgba = remove_exterior_bg(cell, cell_bg, tol_hard=args.tol_hard, tol_soft=args.tol_soft)
            final = crop_and_center(rgba, args.size)
            out_file = out_dir / f"{sprite_id}.png"
            final.save(out_file, optimize=True)
            results.append((sprite_id, final))
            print(f"  [{args.style}/{args.category}] saved {out_file} ({os.path.getsize(out_file) // 1024} KB)")

    build_contact_sheet(results, args.cols, args.rows, args.size, Path(args.preview))
    print(f"  preview contact sheet -> {args.preview} (x_splits={xs}, y_splits={ys}, bg={bg_rgb})")


if __name__ == "__main__":
    main()
