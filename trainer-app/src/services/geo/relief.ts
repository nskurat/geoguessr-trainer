import { mercatorPlane } from './projection';

/*
 * The relief layer's geometry. A relief image is baked (scripts/build-relief.ts) in the
 * "relief plane": u = mercatorPlane x, v = −mercatorPlane y, so image rows run north to
 * south like screen rows. The map places it with the SVG matrix of the country's affine,
 * which works for a generated outline (exact affine) and for a fitted one (France).
 */

const RAD = Math.PI / 180;

/** [u, v] of a geographic position in the relief plane. */
export function reliefPlane(lat: number, lon: number, refLat: number): [number, number] {
  const [x, y] = mercatorPlane(lat, lon, refLat);
  return [x, -y];
}

/** The geographic position [lat, lon] of a relief-plane point. */
export function reliefPlaneToLatLon(u: number, v: number, refLat: number): [number, number] {
  const lat = (2 * Math.atan(Math.exp(-v * RAD)) - Math.PI / 2) / RAD;
  return [lat, u / Math.cos(refLat * RAD)];
}

/**
 * The SVG `matrix(a b c d e f)` that maps relief-plane [u, v] to map units, for the map's
 * affine A = [[A00, A01, A02], [A10, A11, A12]] acting on mercatorPlane [x, y] = [u, −v].
 */
export function reliefMatrix(A: number[][]): [number, number, number, number, number, number] {
  return [A[0][0], A[1][0], -A[0][1], -A[1][1], A[0][2], A[1][2]];
}

/**
 * Brightness (0–255) of the relief image for a Natural Earth SR_HR shaded-relief value:
 * flat ground (`flat`) and anything lighter is white, so a `multiply` blend leaves the
 * map's fills unchanged there; slopes in shadow darken by a power curve.
 */
export function reliefShade(value: number, flat: number, gamma: number): number {
  return Math.round(255 * Math.min(1, Math.pow(Math.max(0, value) / flat, gamma)));
}

/** Whether the relief-plane box [u0, v0, u1, v1] contains every point. */
export function boundsCover(bounds: readonly number[], points: [number, number][]): boolean {
  const [u0, v0, u1, v1] = bounds;
  return points.every(([u, v]) => u >= u0 && u <= u1 && v >= v0 && v <= v1);
}
