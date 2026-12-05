/*
 * Where everything goes on the map, from the outline and the departments' measured bounding
 * boxes (the one input that needs the DOM: `getBBox()` of each drawn department).
 */
import type { Country, Point, Region, RoadClass } from '../../types/geo';
import { smoothPath } from '../../utils/svgPath';
import type { CountryIndex } from '../country/countryIndex';
import { fitProjection, projectionFromAffine, type Projection } from '../geo/projection';
import { localPrefixes } from './items';

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}
export interface ViewBox {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface MapPoint {
  x: number;
  y: number;
}

/** The outline's viewBox (the artifact's France size when it has none). */
export function parseViewBox(viewBox: string | undefined): ViewBox {
  const [x, y, w, h] = (viewBox || '0 0 613 585').split(/[ ,]+/).map(Number);
  return { x, y, w, h };
}

/** A box from an SVG bounding rect. */
export const toBox = (b: { x: number; y: number; width: number; height: number }): Box => ({
  x: b.x,
  y: b.y,
  w: b.width,
  h: b.height,
  cx: b.x + b.width / 2,
  cy: b.y + b.height / 2,
});

/** One region's group of department outlines (a single group without regions). */
export interface LandGroup {
  region?: string;
  departments: { code: string; path: string }[];
}

/**
 * Department outlines grouped by region (or by `grouping`, e.g. the successors), in drawing
 * order; departments without an outline are left out.
 */
export function landGroups(country: Country, grouping: Region[] | undefined = country.regions): LandGroup[] {
  const byId: Record<string, { path: string }> = {};
  country.outline.locations.forEach((l) => (byId[String(l.id).toUpperCase()] = l));
  const regions = grouping ?? [];
  const groups: { region?: string; codes: string[] }[] = regions.length
    ? regions.map((r) => ({ region: r.key, codes: r.codes }))
    : [{ codes: country.departments.map((d) => d.code) }];
  return groups.map((g) => ({
    region: g.region,
    departments: g.codes.filter((c) => byId[c]).map((code) => ({ code, path: byId[code].path })),
  }));
}

/** Centre of the departments' boxes, weighted by box area. */
export function weightedCentre(boxes: Record<string, Box>, codes: string[]): MapPoint {
  let sx = 0;
  let sy = 0;
  let sw = 0;
  for (const c of codes) {
    const b = boxes[c];
    if (!b) continue;
    const w = b.w * b.h;
    sx += b.cx * w;
    sy += b.cy * w;
    sw += w;
  }
  return { x: sx / sw, y: sy / sw };
}

export interface RiverShape {
  id: string;
  d: string;
  /** Line width in px by length. */
  width: number;
  labelAt: Point;
}

/** A numbered road projected onto the map. */
export interface RoadShape {
  id: string;
  class: RoadClass;
  /** Its parts in map units, each ordered from the road's `from` towards its `to`. */
  parts: Point[][];
  /** Every part as one path of straight segments. */
  d: string;
  bbox: ViewBox;
}

export interface Geometry {
  boxes: Record<string, Box>;
  /** Codes of the departments drawn (those with an outline). */
  placed: ReadonlySet<string>;
  projection: Projection;
  regionCentres: Record<string, MapPoint>;
  /** Department label anchors, with the country's nudges. */
  departmentLabels: { code: string; x: number; y: number }[];
  /** Map position of every city, river town and name town, by id. */
  pos: Record<string, Point>;
  /** Map position of every town of a road, by id (separate from `pos`: ids may collide). */
  roadTownPos: Record<string, Point>;
  rivers: RiverShape[];
  /** The country's roads that have a course (empty without roads). */
  roads: RoadShape[];
  roadById: Record<string, RoadShape>;
  zoneLabels: { zone: string; x: number; y: number }[];
  prefixLabels: { code: string; x: number; y: number; text: string }[];
}

export function buildGeometry(ix: CountryIndex, boxes: Record<string, Box>): Geometry {
  const { country } = ix;
  const placedDeps = ix.departments.filter((d) => boxes[d.code]);
  const regionCentres: Record<string, MapPoint> = {};
  for (const r of ix.regions) {
    const c = weightedCentre(boxes, r.codes);
    const nudge = country.regionLabelOffsets?.[r.key];
    regionCentres[r.key] = { x: c.x + (nudge?.dx ?? 0), y: c.y + (nudge?.dy ?? 0) };
  }
  const affine = country.outline.affine;
  const projection = affine
    ? projectionFromAffine(affine, country.projectionRefLat)
    : fitProjection(
        placedDeps.map((d) => ({ lat: d.lat, lon: d.lon, x: boxes[d.code].cx, y: boxes[d.code].cy })),
        country.projectionRefLat,
      );
  const pos: Record<string, Point> = {};
  for (const p of [...ix.cities, ...ix.riverTowns, ...ix.nameTowns]) pos[p.id] = projection.project(p.lat, p.lon);

  const roadTownPos = Object.fromEntries(ix.roadTowns.map((p) => [p.id, projection.project(p.lat, p.lon)]));

  const rivers = ix.rivers.map((r): RiverShape => {
    const pts = r.course.map(([lat, lon]) => projection.project(lat, lon));
    return {
      id: r.id,
      d: smoothPath(pts),
      width: r.lengthKm > 700 ? 3.4 : r.lengthKm > 400 ? 2.7 : 2.1,
      labelAt: pts[Math.floor(pts.length / 2)],
    };
  });

  const roads = ix.roads.flatMap((r): RoadShape[] => {
    const parts = r.course.map((part) => part.map(([lat, lon]) => projection.project(lat, lon))).filter((p) => p.length);
    if (!parts.length) return [];
    let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
    for (const [x, y] of parts.flat()) {
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }
    return [
      {
        id: r.id,
        class: r.class,
        parts,
        d: parts.map((part) => 'M' + part.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')).join(''),
        bbox: { x: x0, y: y0, w: x1 - x0, h: y1 - y0 },
      },
    ];
  });

  return {
    boxes,
    placed: new Set(placedDeps.map((d) => d.code)),
    projection,
    regionCentres,
    departmentLabels: placedDeps.map((d) => {
      const nudge = country.departmentLabelOffsets?.[d.code];
      return { code: d.code, x: boxes[d.code].cx + (nudge?.dx ?? 0), y: boxes[d.code].cy + (nudge?.dy ?? 0) };
    }),
    pos,
    roadTownPos,
    rivers,
    roads,
    roadById: Object.fromEntries(roads.map((r) => [r.id, r])),
    zoneLabels: ix.phoneZones.map((z) => ({ zone: z.zone, ...weightedCentre(boxes, ix.departmentsInZone[z.zone]) })),
    prefixLabels: placedDeps
      .filter((d) => localPrefixes(ix, d.code).length)
      .map((d) => ({ code: d.code, x: boxes[d.code].cx, y: boxes[d.code].cy, text: localPrefixes(ix, d.code).join(' ') })),
  };
}
