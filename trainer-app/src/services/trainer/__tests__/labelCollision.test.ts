import { describe, expect, it } from 'vitest';
import { collidingLabels, estimateLabelSize, type LabelBox } from '../labelCollision';

const label = (key: string, x: number, y: number, priority: number, width = 100, height = 16): LabelBox => ({
  key,
  x,
  y,
  width,
  height,
  priority,
});

describe('collidingLabels', () => {
  it('hides the lower-priority label of an overlapping pair', () => {
    const hidden = collidingLabels([label('pays', 100, 100, 32), label('centre', 150, 105, 39)]);
    expect([...hidden]).toEqual(['pays']);
  });

  it('keeps labels that are clear of each other, with a gap', () => {
    expect(collidingLabels([label('a', 0, 0, 1), label('b', 103, 0, 2)]).size).toBe(0);
    expect(collidingLabels([label('a', 0, 0, 1), label('b', 101, 0, 2)], 2).size).toBe(1);
    expect(collidingLabels([label('a', 0, 0, 1), label('b', 0, 20, 2)]).size).toBe(0);
  });

  it('only checks against labels kept, so a hidden label frees its space', () => {
    // b collides with both; c collides with b only. b goes, so c stays.
    const hidden = collidingLabels([label('a', 0, 0, 3), label('b', 60, 0, 2), label('c', 120, 0, 1)]);
    expect([...hidden]).toEqual(['b']);
  });

  it('breaks priority ties by input order', () => {
    expect([...collidingLabels([label('first', 0, 0, 1), label('second', 10, 0, 1)])]).toEqual(['second']);
  });

  it('estimates a label from its length and font size', () => {
    const s = estimateLabelSize('Bretagne', 13.5);
    expect(s.width).toBeCloseTo(8 * 13.5 * 0.52);
    expect(s.height).toBeCloseTo(13.5 * 1.15);
  });
});
