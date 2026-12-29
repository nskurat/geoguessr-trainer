/*
 * Touch targets for tiny units. At the full view some departments are a few pixels across on
 * a phone (Paris and the petite couronne, Belfort, Berlin, Hamburg, Bremen): too small for a
 * finger. Each unit smaller than the touch minimum gets an invisible target of that size
 * around it, taken from its big neighbours (which stay easy to hit anyway):
 *   - a tap inside one such target means that unit;
 *   - a tap inside two or more (a dense cluster like Paris, where four units share less room
 *     than one fingertip) cannot be told apart by any hit area: it zooms in instead, just
 *     enough for the smallest unit of the cluster to reach the touch size, and answers nothing;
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

/**
 * Slack in "smaller than the touch minimum": the zoom below brings a cluster's smallest unit to exactly the minimum,
 * and rounding can leave it a hair under. It would then stay tiny and take taps from its neighbour.
 */
const SIZE_SLACK_PX = 0.5;

/** What a touch tap means: a unit (or none), or "zoom in by `zoom`" for a dense cluster. */
export type TouchTarget = { unit: string | undefined } | { zoom: number };

/**
 * Resolves a touch tap at `point`; `hit` is the department under the finger (if any).
 */
export function resolveTouch(
  hit: string | undefined,
  point: { x: number; y: number },
  boxes: ScreenBox[],
  minSize = TOUCH_TARGET_PX,
): TouchTarget {
  const tiny = (b: ScreenBox) => Math.min(b.w, b.h) < minSize - SIZE_SLACK_PX;
  const candidates = boxes.filter((b) => {
    if (!tiny(b)) return false;
    const ex = Math.max(0, (minSize - b.w) / 2);
    const ey = Math.max(0, (minSize - b.h) / 2);
    return point.x >= b.x - ex && point.x <= b.x + b.w + ex && point.y >= b.y - ey && point.y <= b.y + b.h + ey;
  });
  if (candidates.length === 1) return { unit: candidates[0].code };
  if (candidates.length > 1) {
    // Size the zoom on the whole cluster near the finger, not only the units under it, so no
    // neighbour is left small enough to take taps from the others afterwards.
    const near = boxes.filter(
      (b) =>
        tiny(b) && Math.hypot(b.x + b.w / 2 - point.x, b.y + b.h / 2 - point.y) <= minSize,
    );
    const smallest = Math.min(...[...candidates, ...near].map((b) => Math.max(1, Math.min(b.w, b.h))));
    return { zoom: Math.max(2, minSize / smallest) };
  }
  return { unit: hit };
}
