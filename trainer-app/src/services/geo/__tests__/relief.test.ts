import { describe, expect, it } from 'vitest';
import { fitProjection, projectionFromAffine } from '../projection';
import { boundsCover, reliefMatrix, reliefPlane, reliefPlaneToLatLon, reliefShade } from '../relief';

/** Applies an SVG matrix(a b c d e f) to a point. */
const apply = ([a, b, c, d, e, f]: number[], [x, y]: [number, number]) => [a * x + c * y + e, b * x + d * y + f];

describe('reliefPlane', () => {
  it('round-trips through reliefPlaneToLatLon', () => {
    for (const [lat, lon, refLat] of [
      [48.85, 2.35, 46.5],
      [-12.05, -77.04, -9.2],
      [54.3, 13.1, 51.2],
    ]) {
      const [u, v] = reliefPlane(lat, lon, refLat);
      const [la, lo] = reliefPlaneToLatLon(u, v, refLat);
      expect(la).toBeCloseTo(lat, 9);
      expect(lo).toBeCloseTo(lon, 9);
    }
  });

  it('runs v from north to south, like image rows', () => {
    expect(reliefPlane(50, 10, 50)[1]).toBeLessThan(reliefPlane(40, 10, 50)[1]);
  });
});

describe('reliefMatrix', () => {
  it('places a relief-plane point where the projection puts the same position (generated affine)', () => {
    const A = [
      [76.79, 0, -273.6],
      [0, -48.12, 3195.58],
    ];
    const proj = projectionFromAffine(A, 51.2);
    const m = reliefMatrix(proj.affine);
    for (const [lat, lon] of [
      [52.52, 13.4],
      [47.42, 10.98],
    ]) {
      const [x, y] = apply(m, reliefPlane(lat, lon, 51.2));
      const [px, py] = proj.project(lat, lon);
      expect(x).toBeCloseTo(px, 6);
      expect(y).toBeCloseTo(py, 6);
    }
  });

  it('handles a fitted affine with rotation and shear terms (France)', () => {
    const anchors = [
      { lat: 48.85, lon: 2.35, x: 300, y: 200 },
      { lat: 43.3, lon: 5.37, x: 420, y: 520 },
      { lat: 47.22, lon: -1.55, x: 120, y: 300 },
      { lat: 50.63, lon: 3.06, x: 330, y: 60 },
    ];
    const proj = fitProjection(anchors, 46.5);
    const m = reliefMatrix(proj.affine);
    const [x, y] = apply(m, reliefPlane(45.76, 4.84, 46.5));
    const [px, py] = proj.project(45.76, 4.84);
    expect(x).toBeCloseTo(px, 6);
    expect(y).toBeCloseTo(py, 6);
  });
});

describe('reliefShade', () => {
  it('is white for flat or lit ground and darkens slopes in shadow', () => {
    expect(reliefShade(200, 200, 1.3)).toBe(255);
    expect(reliefShade(250, 200, 1.3)).toBe(255);
    expect(reliefShade(100, 200, 1.3)).toBe(Math.round(255 * 0.5 ** 1.3));
    expect(reliefShade(-5, 200, 1.3)).toBe(0);
  });
});

describe('boundsCover', () => {
  it('requires every point inside the box, edges included', () => {
    expect(boundsCover([0, 0, 10, 10], [[0, 0], [10, 10], [5, 5]])).toBe(true);
    expect(boundsCover([0, 0, 10, 10], [[5, 5], [10.1, 5]])).toBe(false);
  });
});
