/*
 * What a tap on the map means in the Roads set (docs/specs/roads.md §3): the road nearest to the
 * tap within a screen tolerance, the target winning a near tie, and neutral taps (no road in
 * reach, or the target's class not drawn yet) that cost no attempt.
 */
import type { Point } from '../../types/geo';
import { nearestLines, segmentDistance, type LineItem } from './nearest';

/** Tolerance in screen px: a mouse is exact, a finger needs a 40 px band (the tap-target minimum). */
export const TAP_TOLERANCE_PX = { fine: 12, coarse: 20 } as const;
/** Roads this near the nearest one (px) are a tie: a shared stretch or the point of a crossing. */
export const TAP_TIE_PX = 3;

/** Step 1 of a find question: a tap this near (km) the target's course is right. */
export const NEAR_TAP_KM = 60;
/** A blank shield answers a tap within this radius (px; a 40 px target). */
export const BLANK_TAP_PX = 20;

/** The tolerance for a pointer type ('touch' is the coarse one; keyboard and mouse are fine). */
export const tapTolerance = (pointerType?: string): number =>
  pointerType === 'touch' ? TAP_TOLERANCE_PX.coarse : TAP_TOLERANCE_PX.fine;

export type RoadTap =
  /** A road was tapped (the target if it is among the nearest). */
  | { kind: 'road'; id: string }
  /** No road within tolerance: "Tap on a road". */
  | { kind: 'none' }
  /** The target's class is not drawn yet: "Zoom in — roads appear as you zoom". */
  | { kind: 'zoom' }
  /** Step 1 of a find question: the target is not drawn; how far the tap is from its course (km), and where it was (map units). */
  | { kind: 'near'; km: number; at: Point };

export interface RoadTapInput {
  /** The tap in map units. */
  point: Point;
  /** Screen pixels per map unit: the tolerance is in px, the lines in map units. */
  z: number;
  /** The roads that are drawn (a road that is not on the map cannot be tapped). */
  lines: readonly LineItem[];
  pointerType?: string;
  /** The road being looked for, in a find question. */
  target?: string;
  /** Whether the target is on the map; false makes every tap a "zoom in" nudge. */
  targetDrawn?: boolean;
  /** Blank shields of the candidates (map units): a tap within BLANK_TAP_PX / z answers for the nearest. */
  blanks?: readonly { id: string; at: Point }[];
  /** Step 1: the target's parts (map units) and km per map unit at the tap; a tap is graded by distance unless it hits a drawn road. */
  near?: { parts: readonly Point[][]; kmPerUnit: number };
}

/** Distance from `p` to the nearest point of the polyline parts. */
function distanceToParts(p: Point, parts: readonly Point[][]): number {
  let best = Infinity;
  for (const part of parts) {
    if (part.length === 1) best = Math.min(best, Math.hypot(p[0] - part[0][0], p[1] - part[0][1]));
    for (let i = 1; i < part.length; i++) best = Math.min(best, segmentDistance(p, part[i - 1], part[i]));
  }
  return best;
}

export function resolveRoadTap({ point, z, lines, pointerType, target, targetDrawn = true, blanks, near }: RoadTapInput): RoadTap {
  if (target !== undefined && !targetDrawn) {
    if (!near) return { kind: 'zoom' };
    return { kind: 'near', km: distanceToParts(point, near.parts) * near.kmPerUnit, at: point };
  }
  if (target !== undefined && blanks?.length) {
    const radius = BLANK_TAP_PX / z;
    let best: string | undefined;
    let bestD = Infinity;
    for (const b of blanks) {
      const d = Math.hypot(point[0] - b.at[0], point[1] - b.at[1]);
      if (d <= radius && d < bestD) {
        best = b.id;
        bestD = d;
      }
    }
    if (best !== undefined) return { kind: 'road', id: best };
  }
  const hits = nearestLines(point, lines, tapTolerance(pointerType) / z, TAP_TIE_PX / z);
  // Step 1 after the player zoomed in until the target is drawn: a tap on no line is still "roughly where it runs".
  if (!hits.length && target !== undefined && near) return { kind: 'near', km: distanceToParts(point, near.parts) * near.kmPerUnit, at: point };
  if (!hits.length) return { kind: 'none' };
  if (target !== undefined && hits.some((h) => h.id === target)) return { kind: 'road', id: target };
  return { kind: 'road', id: hits[0].id };
}
