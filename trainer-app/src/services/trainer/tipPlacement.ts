/** Where a rich map tip goes: above the pointer, else below, else beside it; always inside the map box. */

export interface TipSize {
  w: number;
  h: number;
}

/** Gap between the pointer and the tip, in px. */
export const TIP_GAP = 16;

/**
 * Top-left corner of a tip of `size` for a pointer at (`x`, `y`) in a box `boxW` × `boxH` (px, box
 * coordinates). Centred above the pointer when it fits, else below, else to the side with more room.
 */
export function placeTip(x: number, y: number, size: TipSize, boxW: number, boxH: number): { left: number; top: number } {
  const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  const centredX = clamp(x - size.w / 2, 4, boxW - size.w - 4);
  if (y - TIP_GAP - size.h >= 4) return { left: centredX, top: y - TIP_GAP - size.h };
  if (y + TIP_GAP + size.h <= boxH - 4) return { left: centredX, top: y + TIP_GAP };
  const right = x + TIP_GAP + size.w <= boxW - 4 || x < boxW / 2;
  return {
    left: clamp(right ? x + TIP_GAP : x - TIP_GAP - size.w, 4, boxW - size.w - 4),
    top: clamp(y - size.h / 2, 4, boxH - size.h - 4),
  };
}
