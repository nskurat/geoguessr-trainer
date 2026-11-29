/*
 * The map's view as the Roads set reads it: how many km the screen spans (which classes of
 * road are drawn and labelled follow from it) and which part of the map it shows.
 */
import { haversineKm, type Projection } from '../geo/projection';
import { roadVisibility, type RoadVisibility } from '../roads/visibility';
import type { MapPoint, ViewBox } from './geometry';
import { screenScale } from './view';

/** The Roads set zooms in to the full width ÷ 28 (the map's usual cap is ÷ 14), so deeper classes are reachable. */
export const ROAD_ZOOM_CAP = 28;

/** Kilometres per map unit around `at`, from the projection. */
export function kmPerUnit(projection: Projection, at: MapPoint): number {
  const half = 5;
  const [lat1, lon1] = projection.unproject(at.x - half, at.y);
  const [lat2, lon2] = projection.unproject(at.x + half, at.y);
  return haversineKm(lat1, lon1, lat2, lon2) / (2 * half);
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
export function roadViewState(projection: Projection, view: ViewBox, full: ViewBox, size: Size): RoadView {
  const visible = visibleRect(view, size);
  const centre = { x: visible.x + visible.w / 2, y: visible.y + visible.h / 2 };
  const widthKm = visible.w * kmPerUnit(projection, centre);
  const fullKm = full.w * kmPerUnit(projection, { x: full.x + full.w / 2, y: full.y + full.h / 2 });
  // A road wider than the country is framed wider than the full view: still the trunk network in sight.
  const zoomRatio = Math.max(1, full.w / view.w);
  return { widthKm, zoomRatio, visibility: roadVisibility(widthKm, zoomRatio, fullKm / ROAD_ZOOM_CAP), visible };
}
