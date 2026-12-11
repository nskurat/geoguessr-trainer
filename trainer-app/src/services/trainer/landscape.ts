/*
 * Landscape zones (Peru costa / sierra / selva): pure geometry and item ids. A zone is a list
 * of polygons; a polygon is a list of rings (the first outer, the rest holes), each ring a
 * list of [lat, lon]. No DOM, no state.
 */
import type { LatLon, Point } from '../../types/geo';

/** The part of a landscape zone this module needs (a `LandZone` satisfies it). */
export interface ZoneShape {
  id: string;
  polygons: LatLon[][][];
}

type Project = (lat: number, lon: number) => Point;

/** A tap closer than this (screen px) to a zone border is neutral. */
export const LAND_BORDER_PX = 12;

export const zoneItem = (id: string): string => 'g:' + id;
export const exampleItem = (id: string): string => 'x:' + id;

/** 'g:costa#1' → 'costa'; 'g:costa' → 'costa'; anything else → undefined. */
export function zoneIdOf(u: string): string | undefined {
  if (!u.startsWith('g:')) return undefined;
  const id = u.slice(2).split('#')[0];
  return id || undefined;
}

/** 'x:huaraz' → 'huaraz'; else undefined. */
export function exampleIdOf(u: string): string | undefined {
  if (!u.startsWith('x:')) return undefined;
  return u.slice(2) || undefined;
}

/** Even-odd point-in-polygon over all rings of all polygons (holes subtract). */
export function inZone(zone: Pick<ZoneShape, 'polygons'>, lat: number, lon: number): boolean {
  let inside = false;
  for (const polygon of zone.polygons) {
    for (const ring of polygon) {
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [yi, xi] = ring[i];
        const [yj, xj] = ring[j];
        if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
      }
    }
  }
  return inside;
}

/** Ids of the zones containing the point (pilot: 0 or 1). */
export function zonesAt(zones: ZoneShape[], lat: number, lon: number): string[] {
  return zones.filter((z) => inZone(z, lat, lon)).map((z) => z.id);
}

const num = (v: number): string => String(Math.round(v * 100) / 100 + 0);

/** Rings projected to map units: one SVG `d` per zone ("M x,y L … Z" per ring, 2 decimals). */
export function zonePath(zone: Pick<ZoneShape, 'polygons'>, project: Project): string {
  const parts: string[] = [];
  for (const polygon of zone.polygons) {
    for (const ring of polygon) {
      const pts = ring.map(([lat, lon]) => project(lat, lon));
      const first = ring[0];
      const last = ring[ring.length - 1];
      if (pts.length > 1 && first[0] === last[0] && first[1] === last[1]) pts.pop();
      if (!pts.length) continue;
      parts.push(pts.map(([x, y], i) => `${i ? 'L' : 'M'}${num(x)},${num(y)}`).join(' ') + ' Z');
    }
  }
  return parts.join(' ');
}

function distToSegment(p: Point, a: Point, b: Point): number {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

/** Shortest distance, in map units, from p to any ring edge of any zone. */
export function distanceToBorder(
  zones: Pick<ZoneShape, 'polygons'>[],
  project: Project,
  p: Point,
): number {
  let best = Infinity;
  for (const zone of zones) {
    for (const polygon of zone.polygons) {
      for (const ring of polygon) {
        const pts = ring.map(([lat, lon]) => project(lat, lon));
        for (let i = 0; i < pts.length - 1; i++) {
          best = Math.min(best, distToSegment(p, pts[i], pts[i + 1]));
        }
      }
    }
  }
  return best;
}

/**
 * A practice tap: the zone, or null when neutral (no zone, several, within LAND_BORDER_PX / z
 * map units of a border, or `inCountry` false).
 */
export function landTap(args: {
  zones: ZoneShape[];
  project: Project;
  unproject: (x: number, y: number) => LatLon;
  p: Point;
  z: number;
  inCountry: boolean;
}): string | null {
  const { zones, project, unproject, p, z, inCountry } = args;
  if (!inCountry) return null;
  const [lat, lon] = unproject(p[0], p[1]);
  const hit = zonesAt(zones, lat, lon);
  if (hit.length !== 1) return null;
  if (distanceToBorder(zones, project, p) * z < LAND_BORDER_PX) return null;
  return hit[0];
}
