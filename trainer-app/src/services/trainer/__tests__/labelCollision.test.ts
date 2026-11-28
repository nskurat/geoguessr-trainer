import { describe, expect, it } from 'vitest';
import { estimateLabelSize, nudges, placeLabels, type LabelBox } from '../labelCollision';

const label = (key: string, x: number, y: number, priority: number, extra: Partial<LabelBox> = {}): LabelBox => ({
  key,
  x,
  y,
  width: 100,
  height: 16,
  priority,
  ...extra,
});

describe('placeLabels', () => {
  it('hides the lower-priority label of an overlapping pair', () => {
    const { hidden, moved } = placeLabels([label('pays', 100, 100, 32), label('centre', 150, 105, 39)]);
    expect([...hidden]).toEqual(['pays']);
    expect(moved).toEqual({});
  });

  it('keeps labels that are clear of each other, with a gap', () => {
    expect(placeLabels([label('a', 0, 0, 1), label('b', 103, 0, 2)]).hidden.size).toBe(0);
    expect(placeLabels([label('a', 0, 0, 1), label('b', 101, 0, 2)], 2).hidden.size).toBe(1);
    expect(placeLabels([label('a', 0, 0, 1), label('b', 0, 20, 2)]).hidden.size).toBe(0);
  });

  it('only checks against labels placed, so a hidden label frees its space', () => {
    // b collides with both; c collides with b only. b goes, so c stays.
    const { hidden } = placeLabels([label('a', 0, 0, 3), label('b', 60, 0, 2), label('c', 120, 0, 1)]);
    expect([...hidden]).toEqual(['b']);
  });

  it('breaks priority ties by input order', () => {
    expect([...placeLabels([label('first', 0, 0, 1), label('second', 10, 0, 1)]).hidden]).toEqual(['second']);
  });

  it('moves a losing label to its first alternative that is clear', () => {
    const alternatives = [
      { dx: 0, dy: -10 }, // still overlaps
      { dx: 0, dy: 20 }, // clear
    ];
    const { hidden, moved } = placeLabels([label('big', 0, 0, 2), label('small', 10, 0, 1, { alternatives })]);
    expect(hidden.size).toBe(0);
    expect(moved).toEqual({ small: { dx: 0, dy: 20 } });
  });

  it('checks later labels against the moved position', () => {
    const { hidden } = placeLabels([
      label('big', 0, 0, 3),
      label('moved', 10, 0, 2, { alternatives: [{ dx: 0, dy: 20 }] }),
      label('below', 0, 20, 1),
    ]);
    expect([...hidden]).toEqual(['below']);
  });

  it('estimates a label from its length and font size', () => {
    const s = estimateLabelSize('Bretagne', 13.5);
    expect(s.width).toBeCloseTo(8 * 13.5 * 0.52);
    expect(s.height).toBeCloseTo(13.5 * 1.15);
  });
});

describe('nudges', () => {
  it('offers moves by lines and quarter widths that stay inside the area', () => {
    const all = nudges({ x: 0, y: 0, width: 100, height: 10 }, () => true);
    expect(all).toHaveLength(10);
    expect(all[0]).toEqual({ dx: 0, dy: -11 });
    const upOnly = nudges({ x: 0, y: 0, width: 100, height: 10 }, (_x, y) => y < 0);
    expect(upOnly.every((o) => o.dy < 0)).toBe(true);
    expect(nudges({ x: 0, y: 0, width: 100, height: 10 }, () => false)).toEqual([]);
  });
});
