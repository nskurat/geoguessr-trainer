/*
 * Touch targets for tiny units. At the full view some departments are a few pixels across on
 * a phone (Paris and the petite couronne, Belfort, Berlin, Hamburg, Bremen): too small for a
 * finger. Each unit smaller than the touch minimum gets an invisible target of that size
 * around it, taken from its big neighbours (which stay easy to hit anyway):
 *   - a tap inside one such target means that unit;
 *   - a tap inside two or more (a dense cluster like Paris, where four units share less room
 *     than one fingertip) cannot be told apart by any hit area: it zooms in instead, just
 *     enough for the smallest unit of the cluster to reach the touch size, and answers nothing;
 *   - a finger on a big unit reaches a tiny one as far from its shape as it lacks to the touch minimum, at most
 *     NEIGHBOUR_REACH_PX: its box can cover the neighbour, which would lose taps well inside it (New York answered
 *     Connecticut, Ain Rhône);
 *   - other taps are exact.
 */

/** A department's bounding box in screen pixels. */
export interface ScreenBox {
  code: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Minimum touch target in CSS px (comfortable for a fingertip; the app's buttons use 40). */
export const TOUCH_TARGET_PX = 32;

/** At most how far from a tiny unit's shape a tap on a big neighbour still means the tiny one, in CSS px. */
export const NEIGHBOUR_REACH_PX = 10;

/** The units within NEIGHBOUR_REACH_PX of `point` and how far they are, to 2 px: `unitAt` is asked on rings around it. */
export function unitsNear(point: { x: number; y: number }, unitAt: (x: number, y: number) => string | undefined): Map<string, number> {
  const near = new Map<string, number>();
  for (let r = 2; r <= NEIGHBOUR_REACH_PX; r += 2)
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      const code = unitAt(point.x + r * Math.cos(a), point.y + r * Math.sin(a));
      if (code && !near.has(code)) near.set(code, r);
    }
  return near;
}

/**
 * Slack in "smaller than the touch minimum": the zoom below brings a cluster's smallest unit to exactly the minimum,
 * and rounding can leave it a hair under. It would then stay tiny and take taps from its neighbour.
 */
const SIZE_SLACK_PX = 0.5;

/** What a touch tap means: a unit (or none), or "zoom in by `zoom`" for a dense cluster. */
export type TouchTarget = { unit: string | undefined } | { zoom: number };

/**
 * Resolves a touch tap at `point`; `hit` is the department under the finger (if any), `near` the units close to it
 * (`unitsNear`).
 */
export function resolveTouch(
  hit: string | undefined,
  point: { x: number; y: number },
  boxes: ScreenBox[],
  near: ReadonlyMap<string, number>,
  minSize = TOUCH_TARGET_PX,
): TouchTarget {
  const tiny = (b: ScreenBox) => Math.min(b.w, b.h) < minSize - SIZE_SLACK_PX;
  const onBigUnit = boxes.some((b) => b.code === hit && !tiny(b));
  const lacks = (b: ScreenBox) => (minSize - Math.min(b.w, b.h)) / 2;
  const candidates = boxes.filter((b) => {
    if (!tiny(b)) return false;
    const ex = Math.max(0, (minSize - b.w) / 2);
    const ey = Math.max(0, (minSize - b.h) / 2);
    return point.x >= b.x - ex && point.x <= b.x + b.w + ex && point.y >= b.y - ey && point.y <= b.y + b.h + ey;
  });
  if (onBigUnit && !candidates.some((b) => (near.get(b.code) ?? Infinity) <= lacks(b))) return { unit: hit };
  if (candidates.length === 1) return { unit: candidates[0].code };
  if (candidates.length > 1) {
    // Size the zoom on the whole cluster near the finger, not only the units under it, so no
    // neighbour is left small enough to take taps from the others afterwards.
    const cluster = boxes.filter(
      (b) =>
        tiny(b) && Math.hypot(b.x + b.w / 2 - point.x, b.y + b.h / 2 - point.y) <= minSize,
    );
    const smallest = Math.min(...[...candidates, ...cluster].map((b) => Math.max(1, Math.min(b.w, b.h))));
    return { zoom: Math.max(2, minSize / smallest) };
  }
  return { unit: hit };
}
