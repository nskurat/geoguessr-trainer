/* The map's viewBox: fitting areas, zooming at a point, and the screen scale. */
import type { Box, MapPoint, ViewBox } from './geometry';

/**
 * Screen pixels per map unit for an SVG of `size` showing `view` with
 * `preserveAspectRatio="xMidYMid meet"` (what `getScreenCTM().a` reports). 1 before layout.
 */
export function screenScale(size: { width: number; height: number }, view: ViewBox): number {
  const z = Math.min(size.width / view.w, size.height / view.h);
  return z > 0 && Number.isFinite(z) ? z : 1;
}

/** How far the map zooms in, as a fraction of the full width: 1/14 (the Roads set goes deeper). */
export const MAX_ZOOM = 14;

/** The view zoomed by `factor` (<1 zooms in) around map point `pt`, between 1/`maxZoom` and 1.2 of the full width. */
export function zoomAround(view: ViewBox, full: ViewBox, factor: number, pt: MapPoint, maxZoom = MAX_ZOOM): ViewBox {
  const w = Math.min(full.w * 1.2, Math.max(full.w / maxZoom, view.w * factor));
  const k = w / view.w;
  return { x: pt.x - (pt.x - view.x) * k, y: pt.y - (pt.y - view.y) * k, w, h: view.h * k };
}

/** A view of the departments `codes` with a margin; the full view for null. */
export function fitDepartments(boxes: Record<string, Box>, codes: string[] | null, full: ViewBox): ViewBox {
  if (!codes) return { ...full };
  let x0 = 1e9;
  let y0 = 1e9;
  let x1 = -1e9;
  let y1 = -1e9;
  for (const c of codes) {
    const b = boxes[c];
    if (!b) continue;
    x0 = Math.min(x0, b.x);
    y0 = Math.min(y0, b.y);
    x1 = Math.max(x1, b.x + b.w);
    y1 = Math.max(y1, b.y + b.h);
  }
  const pw = (x1 - x0) * 0.12 + 8;
  const ph = (y1 - y0) * 0.12 + 8;
  return { x: x0 - pw, y: y0 - ph, w: x1 - x0 + 2 * pw, h: y1 - y0 + 2 * ph };
}

/** A view of a river's bounding box with a margin. */
export function fitRiver(b: { x: number; y: number; width: number; height: number }): ViewBox {
  const pw = b.width * 0.15 + 12;
  const ph = b.height * 0.15 + 12;
  return { x: b.x - pw, y: b.y - ph, w: b.width + 2 * pw, h: b.height + 2 * ph };
}

/** A view of a road's bounding box (map units) with a margin. */
export const fitRoad = (b: ViewBox): ViewBox => fitRiver({ x: b.x, y: b.y, width: b.w, height: b.h });

/** The nearest of `points` (screen px) to `target` within `maxDistance` px, or null. */
export function nearestWithin<T>(
  points: Iterable<{ item: T; x: number; y: number }>,
  target: { x: number; y: number },
  maxDistance: number,
): T | null {
  let best: T | null = null;
  let bestDistance = maxDistance;
  for (const p of points) {
    const d = Math.hypot(p.x - target.x, p.y - target.y);
    if (d < bestDistance) {
      bestDistance = d;
      best = p.item;
    }
  }
  return best;
}
