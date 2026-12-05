/** Two taps within this time (ms) and distance (px) are a double tap. */
export const DOUBLE_TAP_MS = 300;
export const DOUBLE_TAP_PX = 24;

export interface TapMark {
  /** Time of the tap, ms. */
  t: number;
  /** Position, px. */
  x: number;
  y: number;
}

/** Whether `now` is the second tap of a double tap after `prev`. */
export function isDoubleTap(prev: TapMark | null, now: TapMark): boolean {
  return prev != null && now.t - prev.t <= DOUBLE_TAP_MS && Math.hypot(now.x - prev.x, now.y - prev.y) <= DOUBLE_TAP_PX;
}
