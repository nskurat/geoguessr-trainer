import { describe, expect, it } from 'vitest';
import type { LatLon, Point } from '../../../types/geo';
import {
  distanceToBorder,
  exampleIdOf,
  inZone,
  landTap,
  zoneIdOf,
  zonePath,
  zonesAt,
  type ZoneShape,
} from '../landscape';

// Stub projector: x = lon, y = lat (so map units equal degrees).
const project = (lat: number, lon: number): Point => [lon, lat];
const unproject = (x: number, y: number): LatLon => [y, x];

const square = (lat0: number, lon0: number, size: number): LatLon[] => [
  [lat0, lon0],
  [lat0 + size, lon0],
  [lat0 + size, lon0 + size],
  [lat0, lon0 + size],
  [lat0, lon0],
];

const unit: ZoneShape = { id: 'a', polygons: [[square(0, 0, 1)]] };
const holed: ZoneShape = { id: 'h', polygons: [[square(0, 0, 10), square(4, 4, 2)]] };
const twoParts: ZoneShape = { id: 't', polygons: [[square(0, 0, 1)], [square(5, 5, 1)]] };
const left: ZoneShape = { id: 'l', polygons: [[square(0, 0, 100)]] };
const right: ZoneShape = { id: 'r', polygons: [[square(0, 100, 100)]] };

describe('inZone', () => {
  it('is true inside and false outside a square', () => {
    expect(inZone(unit, 0.5, 0.5)).toBe(true);
    expect(inZone(unit, 1.5, 0.5)).toBe(false);
    expect(inZone(unit, 0.5, -0.5)).toBe(false);
  });
  it('subtracts a hole', () => {
    expect(inZone(holed, 1, 1)).toBe(true);
    expect(inZone(holed, 5, 5)).toBe(false);
  });
  it('covers disjoint polygons', () => {
    expect(inZone(twoParts, 0.5, 0.5)).toBe(true);
    expect(inZone(twoParts, 5.5, 5.5)).toBe(true);
    expect(inZone(twoParts, 3, 3)).toBe(false);
  });
});

describe('zonesAt', () => {
  it('names the zone of each of two adjacent squares, and none outside', () => {
    expect(zonesAt([left, right], 50, 50)).toEqual(['l']);
    expect(zonesAt([left, right], 50, 150)).toEqual(['r']);
    expect(zonesAt([left, right], 50, 250)).toEqual([]);
  });
});

describe('zonePath', () => {
  it('draws a unit square as "M0,0 L0,1 L1,1 L1,0 Z" (closing point dropped)', () => {
    expect(zonePath(unit, project)).toBe('M0,0 L0,1 L1,1 L1,0 Z');
  });
  it('rounds to 2 decimals and drops trailing zeros', () => {
    const z: ZoneShape = { id: 'z', polygons: [[[[0, 0], [0.5, 0], [0.123456, 1.5], [0, 0]]]] };
    expect(zonePath(z, project)).toBe('M0,0 L0,0.5 L1.5,0.12 Z');
  });
});

describe('distanceToBorder', () => {
  it('is 0.5 from the centre of a unit square', () => {
    expect(distanceToBorder([unit], project, [0.5, 0.5])).toBeCloseTo(0.5, 10);
  });
  it('measures to the segment, not the line', () => {
    expect(distanceToBorder([unit], project, [4, 5])).toBeCloseTo(Math.hypot(3, 4), 10);
  });
});

describe('landTap', () => {
  // zone is 100 x 100 map units; z = 1 so map units equal screen px
  const base = { zones: [left, right], project, unproject, z: 1, inCountry: true };
  it('returns the zone well inside it', () => {
    expect(landTap({ ...base, p: [50, 50] })).toBe('l');
  });
  it('is neutral 10 px from a border and answers at 14 px', () => {
    expect(landTap({ ...base, p: [50, 10] })).toBeNull();
    expect(landTap({ ...base, p: [50, 14] })).toBe('l');
  });
  it('scales the tolerance by the zoom', () => {
    expect(landTap({ ...base, p: [50, 14], z: 0.5 })).toBeNull();
    expect(landTap({ ...base, p: [50, 14], z: 2 })).toBe('l');
  });
  it('is neutral outside the country or on no zone', () => {
    expect(landTap({ ...base, p: [50, 50], inCountry: false })).toBeNull();
    expect(landTap({ ...base, p: [500, 500] })).toBeNull();
  });
  it('is neutral where several zones overlap', () => {
    const both: ZoneShape = { id: 'b', polygons: [[square(0, 0, 100)]] };
    expect(landTap({ ...base, zones: [left, both], p: [50, 50] })).toBeNull();
  });
});

describe('item ids', () => {
  it('parses zone ids with and without a copy suffix', () => {
    expect(zoneIdOf('g:costa#2')).toBe('costa');
    expect(zoneIdOf('g:costa')).toBe('costa');
    expect(zoneIdOf('x:a')).toBeUndefined();
    expect(zoneIdOf('75')).toBeUndefined();
  });
  it('parses example ids', () => {
    expect(exampleIdOf('x:huaraz')).toBe('huaraz');
    expect(exampleIdOf('g:costa')).toBeUndefined();
  });
});
