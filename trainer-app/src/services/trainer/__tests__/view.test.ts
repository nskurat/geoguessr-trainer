import { describe, expect, it } from 'vitest';
import { toBox } from '../geometry';
import { fitDepartments, fitRiver, keepInside, nearestGaps, nearestWithin, screenScale, zoomAround } from '../view';

const full = { x: 0, y: 0, w: 600, h: 500 };

describe('view', () => {
  it('keeps a view inside the whole map', () => {
    expect(keepInside({ x: -50, y: 450, w: 300, h: 250 }, full)).toEqual({ x: 0, y: 250, w: 300, h: 250 });
    expect(keepInside({ x: 100, y: 100, w: 300, h: 250 }, full)).toEqual({ x: 100, y: 100, w: 300, h: 250 });
    expect(keepInside({ x: 9, y: 9, w: 700, h: 580 }, full)).toEqual(full);
  });

  it('measures each point to its nearest neighbour', () => {
    expect(nearestGaps([{ x: 0, y: 0 }, { x: 3, y: 4 }, { x: 3, y: 10 }])).toEqual([5, 5, 6]);
    expect(nearestGaps([{ x: 1, y: 1 }])).toEqual([Infinity]);
  });

  it('computes the meet scale, 1 before layout', () => {
    expect(screenScale({ width: 1200, height: 500 }, full)).toBe(1);
    expect(screenScale({ width: 1200, height: 2000 }, full)).toBe(2);
    expect(screenScale({ width: 0, height: 0 }, full)).toBe(1);
  });

  it('zooms around a point and clamps the zoom', () => {
    const v = zoomAround(full, full, 0.5, { x: 300, y: 250 });
    expect(v).toEqual({ x: 150, y: 125, w: 300, h: 250 });
    expect(zoomAround(full, full, 0.001, { x: 0, y: 0 }).w).toBeCloseTo(600 / 14);
    expect(zoomAround(full, full, 10, { x: 0, y: 0 }).w).toBeCloseTo(720);
  });

  it('fits departments and rivers with a margin', () => {
    const boxes = { a: toBox({ x: 100, y: 100, width: 50, height: 50 }) };
    expect(fitDepartments(boxes, null, full)).toEqual(full);
    expect(fitDepartments(boxes, ['a'], full)).toEqual({ x: 86, y: 86, w: 78, h: 78 });
    expect(fitRiver({ x: 0, y: 0, width: 100, height: 0 })).toEqual({ x: -27, y: -12, w: 154, h: 24 });
  });

  it('zooms deeper when asked for a higher cap', () => {
    let v = full;
    for (let i = 0; i < 40; i++) v = zoomAround(v, full, 0.5, { x: 300, y: 250 }, 28);
    expect(v.w).toBeCloseTo(600 / 28);
  });

  it('finds the nearest point within a distance', () => {
    const pts = [
      { item: 'a', x: 0, y: 0 },
      { item: 'b', x: 10, y: 0 },
    ];
    expect(nearestWithin(pts, { x: 7, y: 0 }, 22)).toBe('b');
    expect(nearestWithin(pts, { x: 100, y: 0 }, 22)).toBeNull();
  });
});
