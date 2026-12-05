/*
 * The map's view as the Roads set reads it: how many km the screen spans (which classes of
 * road are drawn and labelled follow from it) and which part of the map it shows.
 */
import { haversineKm, type Projection } from '../geo/projection';
import { segmentDistance } from '../roads/nearest';
import { ROAD_CLASS_THRESHOLDS, roadVisibility, type RoadVisibility } from '../roads/visibility';
import type { Point, RoadClass } from '../../types/geo';
import type { MapPoint, ViewBox } from './geometry';
import { MAX_ZOOM, screenScale } from './view';

/** Kilometres per map unit around `at`, from the projection. */
export function kmPerUnit(projection: Projection, at: MapPoint): number {
  const half = 5;
  const [lat1, lon1] = projection.unproject(at.x - half, at.y);
  const [lat2, lon2] = projection.unproject(at.x + half, at.y);
  return haversineKm(lat1, lon1, lat2, lon2) / (2 * half);
}

/** Width of the full country view, in km. */
export function fullWidthKm(projection: Projection, full: ViewBox): number {
  return full.w * kmPerUnit(projection, { x: full.x + full.w / 2, y: full.y + full.h / 2 });
}

/**
 * The Roads set's zoom cap (÷ full width) for a country whose roads have `classes`: deep enough
 * that the narrowest drawn class (1.5× margin) is reachable, never below the map's usual cap.
 */
export function roadZoomCap(fullKm: number, classes: readonly RoadClass[]): number {
  let minDraw = Infinity;
  for (const c of classes) {
    const d = ROAD_CLASS_THRESHOLDS[c].drawKm;
    if (Number.isFinite(d)) minDraw = Math.min(minDraw, d);
  }
  if (!Number.isFinite(minDraw)) return MAX_ZOOM;
  return Math.max(MAX_ZOOM, fullKm / (minDraw / 1.5));
}

export type Size = { width: number; height: number };

/**
 * The part of the map the SVG shows, in map units: `view` fitted into a `size` px box
 * (`preserveAspectRatio="meet"`), so it can be wider or taller than the viewBox itself.
 * Before layout (no size) it is the viewBox.
 */
export function visibleRect(view: ViewBox, size: Size): ViewBox {
  const z = screenScale(size, view);
  const w = size.width > 0 ? size.width / z : view.w;
  const h = size.height > 0 ? size.height / z : view.h;
  return { x: view.x + view.w / 2 - w / 2, y: view.y + view.h / 2 - h / 2, w, h };
}

export interface RoadView {
  /** Width of what the screen shows, in km. */
  widthKm: number;
  /** How far past the full country view the map is zoomed. */
  zoomRatio: number;
  visibility: RoadVisibility;
  /** The visible area in map units. */
  visible: ViewBox;
}

/** The road classes drawn and labelled for `view`, shown in a `size` px box (`full` is the country view). */
export function roadViewState(projection: Projection, view: ViewBox, full: ViewBox, size: Size, zoomCap = MAX_ZOOM): RoadView {
  const visible = visibleRect(view, size);
  const centre = { x: visible.x + visible.w / 2, y: visible.y + visible.h / 2 };
  const widthKm = visible.w * kmPerUnit(projection, centre);
  const fullKm = fullWidthKm(projection, full);
  // A road wider than the country is framed wider than the full view: still the trunk network in sight.
  const zoomRatio = Math.max(1, full.w / view.w);
  return { widthKm, zoomRatio, visibility: roadVisibility(widthKm, zoomRatio, fullKm / zoomCap), visible };
}

/** Step-2 / reveal / name frame widths in km by device (phone = map ≤ 600 px wide). */
export const ROAD_FRAME_KM = { find: { desktop: 180, phone: 150 }, name: { desktop: 200, phone: 170 } } as const;

export interface RoadFrameInput {
  /** The target's parts, in map units. */
  target: readonly Point[][];
  /** Frame centre wanted (the tap, or the target's box centre). */
  at: MapPoint;
  widthKm: number;
  /** Km per map unit at `at`. */
  kmPerUnit: number;
  /** Map size in px. */
  size: Size;
  /** Room for the zoom buttons on the right, px. */
  insetRightPx?: number;
}

const FRAME_MARGIN = 0.15;

/**
 * A viewBox with the size's aspect, `widthKm` wide, centred on `at`, shifted so the target's
 * point nearest `at` lies inside the inner box (15 % margins; right margin + inset).
 */
export function roadFrame({ target, at, widthKm, kmPerUnit: kpu, size, insetRightPx = 64 }: RoadFrameInput): ViewBox {
  const w = widthKm / kpu;
  const h = size.width > 0 && size.height > 0 ? (w * size.height) / size.width : w;
  const c = { x: at.x, y: at.y };
  // The target's point nearest `at`.
  let p: MapPoint | null = null;
  let best = Infinity;
  const q: Point = [at.x, at.y];
  for (const part of target) {
    for (let i = 0; i < part.length; i++) {
      const a = part[i];
      const b = part.length === 1 ? a : part[i + 1];
      if (!b) continue;
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const len2 = dx * dx + dy * dy;
      const t = len2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / len2)) : 0;
      const px = a[0] + t * dx;
      const py = a[1] + t * dy;
      const d = segmentDistance(q, a, b);
      if (d < best) {
        best = d;
        p = { x: px, y: py };
      }
    }
  }
  if (p) {
    const insetUnits = size.width > 0 ? insetRightPx * (w / size.width) : 0;
    const minX = c.x - w / 2 + FRAME_MARGIN * w;
    const maxX = c.x + w / 2 - FRAME_MARGIN * w - insetUnits;
    const minY = c.y - h / 2 + FRAME_MARGIN * h;
    const maxY = c.y + h / 2 - FRAME_MARGIN * h;
    if (p.x < minX) c.x -= minX - p.x;
    else if (p.x > maxX) c.x += p.x - maxX;
    if (p.y < minY) c.y -= minY - p.y;
    else if (p.y > maxY) c.y += p.y - maxY;
  }
  return { x: c.x - w / 2, y: c.y - h / 2, w, h };
}
