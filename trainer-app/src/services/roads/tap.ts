/*
 * What a tap on the map means in the Roads set (docs/specs/roads.md §3): the road nearest to the
 * tap within a screen tolerance, the target winning a near tie, and neutral taps (no road in
 * reach, or the target's class not drawn yet) that cost no attempt.
 */
import type { Point } from '../../types/geo';
import { nearestLines, type LineItem } from './nearest';

/** Tolerance in screen px: a mouse is exact, a finger needs a 40 px band (the tap-target minimum). */
export const TAP_TOLERANCE_PX = { fine: 12, coarse: 20 } as const;
/** Roads this near the nearest one (px) are a tie: a shared stretch or the point of a crossing. */
export const TAP_TIE_PX = 3;

/** The tolerance for a pointer type ('touch' is the coarse one; keyboard and mouse are fine). */
export const tapTolerance = (pointerType?: string): number =>
  pointerType === 'touch' ? TAP_TOLERANCE_PX.coarse : TAP_TOLERANCE_PX.fine;

export type RoadTap =
  /** A road was tapped (the target if it is among the nearest). */
  | { kind: 'road'; id: string }
  /** No road within tolerance: "Tap on a road". */
  | { kind: 'none' }
  /** The target's class is not drawn yet: "Zoom in — roads appear as you zoom". */
  | { kind: 'zoom' };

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
}

export function resolveRoadTap({ point, z, lines, pointerType, target, targetDrawn = true }: RoadTapInput): RoadTap {
  if (target !== undefined && !targetDrawn) return { kind: 'zoom' };
  const hits = nearestLines(point, lines, tapTolerance(pointerType) / z, TAP_TIE_PX / z);
  if (!hits.length) return { kind: 'none' };
  if (target !== undefined && hits.some((h) => h.id === target)) return { kind: 'road', id: target };
  return { kind: 'road', id: hits[0].id };
}
