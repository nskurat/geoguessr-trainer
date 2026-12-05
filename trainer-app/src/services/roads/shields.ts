/*
 * Where the shields go along the roads (docs/specs/roads.md §2 "Look"): one shield per stretch
 * of on-screen length, at most a few on screen, highest priority first, and none that would
 * cover another shield or an item to avoid (a tier-1 city and its name). Pure: lines are in
 * map units, everything else in screen pixels, so the answer changes with the zoom.
 */
import type { Point } from '../../types/geo';

/** A box in screen pixels. */
export interface PixelRect {
  /** Centre. */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ShieldLine {
  id: string;
  /** Higher is placed first (selected road, then class 1, then class 2). */
  priority: number;
  /** The shield's width in px (its number's length). */
  width: number;
  /** Polylines in map units. */
  parts: Point[][];
}

export interface ShieldOptions {
  /** Screen pixels per map unit. */
  z: number;
  /** Map position of the viewport's top left corner. */
  origin: Point;
  /** The viewport in px. */
  size: { width: number; height: number };
  /** On-screen length of line per shield (220 px; 160 on phones). */
  spacing: number;
  /** Most shields on screen (12; 8 on phones). */
  max: number;
  /** The shield's height in px. */
  height: number;
  /** Boxes in px that no shield may cover. */
  avoid?: PixelRect[];
  /** Lines that get a shield even when only a sliver of them is on screen (the selected road). */
  always?: ReadonlySet<string>;
}

export interface PlacedShield {
  id: string;
  /** Centre, in map units. */
  at: Point;
}

/** A piece of a line inside the viewport, in px. */
interface Segment {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  length: number;
}

/** The part of the segment a→b inside the box (Liang–Barsky), or null. */
export function clipSegment(
  a: Point,
  b: Point,
  box: { x0: number; y0: number; x1: number; y1: number },
): [Point, Point] | null {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  let t0 = 0;
  let t1 = 1;
  const edges: [number, number][] = [
    [-dx, a[0] - box.x0],
    [dx, box.x1 - a[0]],
    [-dy, a[1] - box.y0],
    [dy, box.y1 - a[1]],
  ];
  for (const [p, q] of edges) {
    if (p === 0) {
      if (q < 0) return null;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
  }
  return [
    [a[0] + t0 * dx, a[1] + t0 * dy],
    [a[0] + t1 * dx, a[1] + t1 * dy],
  ];
}

/** The pieces of the line's parts (px) that lie inside the box. */
function visibleSegments(
  line: ShieldLine,
  toPx: (p: Point) => Point,
  box: { x0: number; y0: number; x1: number; y1: number },
): Segment[] {
  const out: Segment[] = [];
  for (const part of line.parts) {
    for (let i = 1; i < part.length; i++) {
      const clipped = clipSegment(toPx(part[i - 1]), toPx(part[i]), box);
      if (!clipped) continue;
      const [[ax, ay], [bx, by]] = clipped;
      const length = Math.hypot(bx - ax, by - ay);
      if (length > 0) out.push({ ax, ay, bx, by, length });
    }
  }
  return out;
}

/** The point `distance` px along the segments, walked in order. */
function pointAlong(segments: Segment[], distance: number): Point {
  let left = distance;
  for (const s of segments) {
    if (left <= s.length) {
      const k = s.length ? left / s.length : 0;
      return [s.ax + (s.bx - s.ax) * k, s.ay + (s.by - s.ay) * k];
    }
    left -= s.length;
  }
  const last = segments[segments.length - 1];
  return [last.bx, last.by];
}

const overlaps = (a: PixelRect, b: PixelRect, gap: number) =>
  Math.abs(a.x - b.x) * 2 < a.width + b.width + 2 * gap && Math.abs(a.y - b.y) * 2 < a.height + b.height + 2 * gap;

/**
 * Where along its first stretch (all of a short road) a road's first shield is tried, in order:
 * the middle, then outwards in steps of 5 %.
 */
const FIRST_FRACTIONS = [0.5, ...Array.from({ length: 9 }, (_, i) => [0.45 - i * 0.05, 0.55 + i * 0.05]).flat()];

/** The shield's own box must be at least this far from every other shield and avoided box. */
const GAP = 3;

/**
 * The shields to draw. Roads are taken highest priority first, and each gets one shield before
 * any gets a second, so a long road does not use up the budget. A road is shown one shield per
 * `spacing` px of its on-screen length (at least one where it fits), evenly along it; a spot
 * that would overlap another shield or an avoided box is shifted a quarter of a stretch either
 * way, else dropped. Shields keep inside the viewport.
 */
export function placeShields(lines: ShieldLine[], o: ShieldOptions): PlacedShield[] {
  const { z, origin, size } = o;
  const toPx = (p: Point): Point => [(p[0] - origin[0]) * z, (p[1] - origin[1]) * z];
  const toMap = (p: Point): Point => [origin[0] + p[0] / z, origin[1] + p[1] / z];
  const placed: { id: string; box: PixelRect }[] = [];
  const blocked = (box: PixelRect) =>
    (o.avoid ?? []).some((a) => overlaps(box, a, GAP)) || placed.some((p) => overlaps(box, p.box, GAP));

  const sorted = lines
    .map((line, i) => ({ line, i }))
    .sort((a, b) => b.line.priority - a.line.priority || a.i - b.i)
    .map(({ line }) => {
      const box = {
        x0: line.width / 2 + 2,
        y0: o.height / 2 + 2,
        x1: size.width - line.width / 2 - 2,
        y1: size.height - o.height / 2 - 2,
      };
      const segments = visibleSegments(line, toPx, box);
      const length = segments.reduce((sum, s) => sum + s.length, 0);
      // Every stretch of `spacing` px gets a shield; a shorter run still gets one if it can hold it.
      const fits = length >= line.width + 8 || (o.always?.has(line.id) && length > 0);
      const count = fits ? Math.max(1, Math.floor(length / o.spacing)) : 0;
      return { line, segments, length, count };
    });

  const tryPlace = (item: (typeof sorted)[number], k: number): boolean => {
    const step = item.length / item.count;
    // A road's first shield tries its first stretch from the middle out, then the whole road (every
    // road on screen gets a shield where one fits); later ones keep to their stretch.
    const ds =
      k === 0
        ? [...FIRST_FRACTIONS.map((f) => step * f), ...(item.count > 1 ? FIRST_FRACTIONS.map((f) => item.length * f) : [])]
        : [0, step / 4, -step / 4].map((shift) => step * (k + 0.5) + shift);
    for (const raw of ds) {
      const d = Math.min(item.length, Math.max(0, raw));
      const [x, y] = pointAlong(item.segments, d);
      const box = { x, y, width: item.line.width, height: o.height };
      if (blocked(box)) continue;
      placed.push({ id: item.line.id, box });
      return true;
    }
    return false;
  };

  const maxCount = Math.max(0, ...sorted.map((s) => s.count));
  const out: PlacedShield[] = [];
  for (let k = 0; k < maxCount && out.length < o.max; k++) {
    for (const item of sorted) {
      if (k >= item.count || out.length >= o.max) continue;
      const before = placed.length;
      if (tryPlace(item, k)) {
        const { x, y } = placed[before].box;
        out.push({ id: item.line.id, at: toMap([x, y]) });
      }
    }
  }
  return out;
}
