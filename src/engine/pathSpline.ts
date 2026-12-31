import type { Point } from '../types/game';

export interface SmoothPathData {
  points: Point[];
  tangents: Point[];
  cumLengths: number[];
  totalLength: number;
}

/**
 * Turns low-poly waypoint corners into silky-smooth rounded curves using
 * quadratic corner-fillet interpolation followed by uniform arc-length resampling.
 * Both the road renderer AND enemy/walker movement share this exact curve!
 */
export function buildSmoothPath(
  waypoints: Point[],
  cornerRadius = 42,
  filletSamples = 12,
  resampleStep = 10,
): SmoothPathData {
  if (waypoints.length < 2) {
    return {
      points: [...waypoints],
      tangents: waypoints.map(() => ({ x: 1, y: 0 })),
      cumLengths: waypoints.map(() => 0),
      totalLength: 0,
    };
  }

  // Pass 1: Corner-fillet subdivision
  const raw: Point[] = [waypoints[0]];
  for (let i = 1; i < waypoints.length - 1; i++) {
    const prev = waypoints[i - 1];
    const curr = waypoints[i];
    const next = waypoints[i + 1];

    const v1x = prev.x - curr.x;
    const v1y = prev.y - curr.y;
    const d1 = Math.hypot(v1x, v1y);

    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const d2 = Math.hypot(v2x, v2y);

    if (d1 < 1 || d2 < 1) {
      raw.push(curr);
      continue;
    }

    const r = Math.min(cornerRadius, d1 * 0.44, d2 * 0.44);
    const pStart = { x: curr.x + (v1x / d1) * r, y: curr.y + (v1y / d1) * r };
    const pEnd = { x: curr.x + (v2x / d2) * r, y: curr.y + (v2y / d2) * r };

    raw.push(pStart);
    for (let s = 1; s < filletSamples; s++) {
      const t = s / filletSamples;
      const omt = 1 - t;
      raw.push({
        x: omt * omt * pStart.x + 2 * omt * t * curr.x + t * t * pEnd.x,
        y: omt * omt * pStart.y + 2 * omt * t * curr.y + t * t * pEnd.y,
      });
    }
    raw.push(pEnd);
  }
  raw.push(waypoints[waypoints.length - 1]);

  // Pass 2: Cumulative length along raw curve
  const rawCum: number[] = [0];
  let total = 0;
  for (let i = 1; i < raw.length; i++) {
    const seg = Math.hypot(raw[i].x - raw[i - 1].x, raw[i].y - raw[i - 1].y);
    total += seg;
    rawCum.push(total);
  }

  // Pass 3: Uniform arc-length resampling for silky tangent stamps & movement
  const count = Math.max(2, Math.ceil(total / resampleStep) + 1);
  const points: Point[] = [];
  const cumLengths: number[] = [];
  let cursor = 0;
  for (let k = 0; k < count; k++) {
    const targetDist = k === count - 1 ? total : (k / (count - 1)) * total;
    while (cursor < raw.length - 2 && rawCum[cursor + 1] < targetDist) {
      cursor += 1;
    }
    const segLen = rawCum[cursor + 1] - rawCum[cursor];
    const frac = segLen > 0.0001 ? (targetDist - rawCum[cursor]) / segLen : 0;
    points.push({
      x: raw[cursor].x + (raw[cursor + 1].x - raw[cursor].x) * frac,
      y: raw[cursor].y + (raw[cursor + 1].y - raw[cursor].y) * frac,
    });
    cumLengths.push(targetDist);
  }

  // Pass 4: Smooth unit tangents at every resampled point
  const tangents: Point[] = points.map((_, idx) => {
    const a = points[Math.max(0, idx - 1)];
    const b = points[Math.min(points.length - 1, idx + 1)];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: dx / len, y: dy / len };
  });

  return { points, tangents, cumLengths, totalLength: total };
}

export function samplePointAtDistance(
  spline: SmoothPathData,
  dist: number,
): { x: number; y: number; tx: number; ty: number } {
  if (spline.points.length === 0) return { x: 0, y: 0, tx: 1, ty: 0 };
  if (dist <= 0) {
    return { ...spline.points[0], tx: spline.tangents[0].x, ty: spline.tangents[0].y };
  }
  if (dist >= spline.totalLength) {
    const last = spline.points.length - 1;
    return { ...spline.points[last], tx: spline.tangents[last].x, ty: spline.tangents[last].y };
  }
  // Binary search segment
  let lo = 0;
  let hi = spline.cumLengths.length - 1;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (spline.cumLengths[mid] <= dist) lo = mid;
    else hi = mid;
  }
  const len = spline.cumLengths[hi] - spline.cumLengths[lo];
  const f = len > 0.0001 ? (dist - spline.cumLengths[lo]) / len : 0;
  return {
    x: spline.points[lo].x + (spline.points[hi].x - spline.points[lo].x) * f,
    y: spline.points[lo].y + (spline.points[hi].y - spline.points[lo].y) * f,
    tx: spline.tangents[lo].x,
    ty: spline.tangents[lo].y,
  };
}
