import { describe, expect, it } from 'vitest';
import type { Point } from '../../../types/geo';
import { clipSegment, placeShields, type ShieldLine, type ShieldOptions } from '../shields';

const box = { x0: 0, y0: 0, x1: 100, y1: 100 };

describe('clipSegment', () => {
  it('keeps a segment inside the box', () => {
    expect(clipSegment([10, 10], [90, 50], box)).toEqual([[10, 10], [90, 50]]);
  });

  it('cuts a segment that leaves the box', () => {
    expect(clipSegment([-50, 50], [50, 50], box)).toEqual([[0, 50], [50, 50]]);
    expect(clipSegment([50, -100], [50, 200], box)).toEqual([[50, 0], [50, 100]]);
  });

  it('drops a segment outside the box', () => {
    expect(clipSegment([-50, 10], [-10, 90], box)).toBeNull();
    expect(clipSegment([0, 150], [100, 150], box)).toBeNull();
  });
});

const line = (id: string, priority: number, parts: Point[][], width = 30): ShieldLine => ({ id, priority, width, parts });
const options = (patch: Partial<ShieldOptions> = {}): ShieldOptions => ({
  z: 1,
  origin: [0, 0],
  size: { width: 1000, height: 600 },
  spacing: 220,
  max: 12,
  height: 18,
  ...patch,
});
const ids = (s: { id: string }[]) => s.map((p) => p.id);

describe('placeShields', () => {
  it('puts one shield in the middle of a line shorter than the spacing', () => {
    const [s] = placeShields([line('a', 1, [[[100, 300], [300, 300]]])], options());
    expect(s).toEqual({ id: 'a', at: [200, 300] });
  });

  it('gives one shield per stretch of spacing, evenly along the line', () => {
    const xs = placeShields([line('a', 1, [[[0, 300], [900, 300]]])], options()).map((s) => s.at[0]);
    expect(xs).toHaveLength(4);
    const gaps = xs.slice(1).map((x, i) => x - xs[i]);
    for (const gap of gaps) expect(gap).toBeCloseTo(gaps[0]);
    expect(gaps[0]).toBeGreaterThan(200);
  });

  it('works in map units: the zoom scales the on-screen length, the origin shifts it', () => {
    const l = line('a', 1, [[[0, 0], [10, 0]]]);
    expect(placeShields([l], options({ z: 20, origin: [-5, 0] })).length).toBe(0);
    const out = placeShields([l], options({ z: 20, origin: [-5, -10] }));
    expect(out).toHaveLength(1);
    expect(out[0].at[0]).toBeCloseTo(5);
  });

  it('counts only the length inside the viewport and keeps shields inside it', () => {
    const l = line('a', 1, [[[-5000, 300], [5000, 300]]]);
    const shields = placeShields([l], options());
    expect(shields.length).toBe(4);
    for (const s of shields) {
      expect(s.at[0]).toBeGreaterThanOrEqual(15);
      expect(s.at[0]).toBeLessThanOrEqual(985);
    }
  });

  it('shows nothing for a road that is off screen or too short to hold a shield', () => {
    expect(placeShields([line('far', 1, [[[2000, 0], [3000, 0]]])], options())).toEqual([]);
    expect(placeShields([line('stub', 1, [[[100, 100], [110, 100]]])], options())).toEqual([]);
  });

  it('gives the selected road a shield even where only a sliver shows', () => {
    const sliver = line('sel', 9, [[[975, 100], [1500, 100]]]);
    expect(placeShields([sliver], options())).toEqual([]);
    expect(ids(placeShields([sliver], options({ always: new Set(['sel']) })))).toEqual(['sel']);
  });

  it('takes the highest priority first and stops at the maximum', () => {
    const lines = [
      line('c2', 1, [[[0, 100], [200, 100]]]),
      line('c1', 2, [[[0, 200], [200, 200]]]),
      line('sel', 3, [[[0, 300], [200, 300]]]),
    ];
    expect(ids(placeShields(lines, options({ max: 2 })))).toEqual(['sel', 'c1']);
  });

  it('gives every road its first shield before any road its second', () => {
    const long = line('long', 5, [[[0, 100], [1000, 100]]]);
    const short = line('short', 1, [[[0, 300], [200, 300]]]);
    const out = placeShields([long, short], options({ max: 3 }));
    expect(ids(out)).toEqual(['long', 'short', 'long']);
  });

  it('drops a shield that would cover another, or moves it a quarter stretch', () => {
    const a = line('a', 2, [[[0, 100], [400, 100]]]);
    const b = line('b', 1, [[[0, 100], [400, 100]]]);
    const out = placeShields([a, b], options({ spacing: 400 }));
    expect(ids(out)).toEqual(['a', 'b']);
    expect(out[0].at).not.toEqual(out[1].at);
    expect(Math.abs(out[0].at[0] - out[1].at[0])).toBeGreaterThanOrEqual(30);
    const wide = line('w', 1, [[[0, 100], [400, 100]]], 300);
    expect(ids(placeShields([a, wide], options({ spacing: 400 })))).toEqual(['a']);
  });

  it('tries other spots along a road for its first shield when the middle is blocked', () => {
    const l = line('a', 1, [[[100, 300], [900, 300]]]);
    const middle = { x: 500, y: 300, width: 60, height: 40 };
    const [s] = placeShields([l], options({ spacing: 2000, avoid: [middle] }));
    expect(s.id).toBe('a');
    expect(Math.abs(s.at[0] - 500)).toBeGreaterThan(30);
  });

  it('falls back to the whole road for its first shield when its first stretch is blocked', () => {
    const l = line('a', 1, [[[0, 300], [900, 300]]]);
    const firstHalf = { x: 225, y: 300, width: 450, height: 40 };
    const out = placeShields([l], options({ spacing: 450, avoid: [firstHalf] }));
    expect(out.length).toBeGreaterThan(0);
    expect(out.every((s) => s.at[0] > 450)).toBe(true);
  });

  it('keeps clear of the boxes to avoid, such as a city label', () => {
    const l = line('a', 1, [[[0, 100], [400, 100]]]);
    const city = { x: 200, y: 100, width: 80, height: 16 };
    const [moved] = placeShields([l], options({ spacing: 400, avoid: [city] }));
    expect(Math.abs(moved.at[0] - 200)).toBeGreaterThan(55);
    expect(placeShields([l], options({ spacing: 400, avoid: [{ ...city, width: 600 }] }))).toEqual([]);
    const away = { x: 200, y: 400, width: 80, height: 16 };
    expect(ids(placeShields([l], options({ spacing: 400, avoid: [away] })))).toEqual(['a']);
  });

  it('is the same on every call (no randomness)', () => {
    const lines = [line('a', 2, [[[0, 100], [900, 100]]]), line('b', 1, [[[300, 0], [300, 500]]])];
    expect(placeShields(lines, options())).toEqual(placeShields(lines, options()));
  });
});
