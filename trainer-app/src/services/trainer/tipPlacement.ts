/** Where a rich map tip goes: above the pointer, else below, else beside it; always inside the map box. */

export interface TipSize {
  w: number;
  h: number;
}

/** Gap between the pointer and the tip, in px. */
export const TIP_GAP = 16;
/** Least gap between the tip and the map's edges, in px. */
export const EDGE = 10;

/**
 * Top-left corner of a tip of `size` for a pointer at (`x`, `y`) in a box `boxW` × `boxH` (px, box
 * coordinates). Centred above the pointer when it fits, else below, else to the side with more room.
 */
export function placeTip(x: number, y: number, size: TipSize, boxW: number, boxH: number): { left: number; top: number } {
  const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  const centredX = clamp(x - size.w / 2, EDGE, boxW - size.w - EDGE);
  if (y - TIP_GAP - size.h >= EDGE) return { left: centredX, top: y - TIP_GAP - size.h };
  if (y + TIP_GAP + size.h <= boxH - EDGE) return { left: centredX, top: y + TIP_GAP };
  const right = x + TIP_GAP + size.w <= boxW - EDGE || x < boxW / 2;
  return {
    left: clamp(right ? x + TIP_GAP : x - TIP_GAP - size.w, EDGE, boxW - size.w - EDGE),
    top: clamp(y - size.h / 2, EDGE, boxH - size.h - EDGE),
  };
}
