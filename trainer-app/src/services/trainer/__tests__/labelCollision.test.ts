import { describe, expect, it } from 'vitest';
import { dotNamesOnLeft, estimateLabelSize, nudges, placeLabels, type LabelBox, fitCodeLines, fitDotNames, sideEdges } from '../labelCollision';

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

describe('dotNamesOnLeft', () => {
  const name = (key: string, x: number, y: number, text = 'Bengaluru') => ({ key, x, y, text });

  it('keeps a name right of its dot when nothing is in the way', () => {
    expect(dotNamesOnLeft([name('a', 100, 100)], [{ x: 100, y: 100 }], 12, 7, 4).size).toBe(0);
  });

  it('moves a name left when its right box covers another dot', () => {
    const dots = [{ x: 100, y: 100 }, { x: 150, y: 102 }];
    expect([...dotNamesOnLeft([name('a', 100, 100)], dots, 12, 7, 4)]).toEqual(['a']);
  });

  it('ignores dots above or below the line', () => {
    const dots = [{ x: 100, y: 100 }, { x: 150, y: 130 }];
    expect(dotNamesOnLeft([name('a', 100, 100)], dots, 12, 7, 4).size).toBe(0);
  });

  it('stays right when the left side is blocked too', () => {
    const dots = [{ x: 100, y: 100 }, { x: 150, y: 100 }, { x: 50, y: 100 }];
    expect(dotNamesOnLeft([name('a', 100, 100)], dots, 12, 7, 4).size).toBe(0);
  });
});

describe('dotNamesOnLeft, names against names', () => {
  it('does not flip a name onto a name placed before it', () => {
    // "Jaisalmer" sits right of x=0; "Jaipur" at x=90 is blocked on the right by a dot, and its
    // left box would land on "Jaisalmer": both sides cost one, so it stays right.
    const names = [
      { key: 'j', x: 0, y: 0, text: 'Jaisalmer' },
      { key: 'p', x: 90, y: 0, text: 'Jaipur' },
    ];
    const dots = [{ x: 0, y: 0 }, { x: 90, y: 0 }, { x: 120, y: 0 }];
    expect(dotNamesOnLeft(names, dots, 12, 7, 4).has('p')).toBe(false);
  });
});

describe('dotNamesOnLeft, a name that comes later', () => {
  it('does not flip a name onto one that comes after it in the list', () => {
    // "Clermont-Ferrand" at x=100 is blocked on the right by a dot; on its left sits "Limoges",
    // listed after it, whose name runs right over the same place. Both sides cost one: stay right.
    const names = [
      { key: 'c', x: 100, y: 0, text: 'Clermont-Ferrand' },
      { key: 'l', x: 0, y: 0, text: 'Limoges' },
    ];
    const dots = [{ x: 100, y: 0 }, { x: 0, y: 0 }, { x: 140, y: 0 }];
    expect(dotNamesOnLeft(names, dots, 12, 7, 4).has('c')).toBe(false);
  });
});

describe('dotNamesOnLeft, at the map edge', () => {
  const names = [{ key: 'a', x: 100, y: 0, text: 'Bengaluru' }]; // about 56 px wide
  const left = (dots: { x: number; y: number }[], edges: { left: number; right: number }) =>
    dotNamesOnLeft(names, dots, 12, 7, 4, edges).has('a');

  it('moves a name left when the right edge would cut it', () => {
    expect(left([], { left: 0, right: 150 })).toBe(true);
    expect(left([], { left: 0, right: 200 })).toBe(false);
  });
  it('stays right when the left side is cut too, or covers two dots', () => {
    expect(left([], { left: 50, right: 150 })).toBe(false);
    expect(left([{ x: 60, y: 0 }, { x: 80, y: 0 }], { left: 0, right: 150 })).toBe(false);
  });
});

describe('sideEdges', () => {
  it('takes the framed view, or the box where it is wider', () => {
    expect(sideEdges({ x: 10, w: 100 }, 2, 200)).toEqual({ left: 20, right: 220 });
    expect(sideEdges({ x: 10, w: 100 }, 2, 300)).toEqual({ left: -30, right: 270 });
  });
});

describe('fitCodeLines', () => {
  const codes = ['225', '318', '337', '504', '985'];
  // At 10 px a code is about 16 px wide, five on a line 99 px; a line is 11.5 px tall.
  it('takes the fewest lines that fit the unit', () => {
    expect(fitCodeLines(codes, { width: 120, height: 60 }, 10)).toEqual(['225 318 337 504 985']);
    expect(fitCodeLines(codes, { width: 60, height: 60 }, 10)).toEqual(['225 318 337', '504 985']);
  });
  it('gives up when nothing fits, but always keeps a single code', () => {
    expect(fitCodeLines(codes, { width: 20, height: 30 }, 10)).toBeNull();
    expect(fitCodeLines(['302'], { width: 4, height: 4 }, 10)).toEqual(['302']);
  });
});

describe('fitDotNames', () => {
  const name = (key: string, x: number, y = 100) => ({ key, x, y, text: 'Cikampek' });
  const fit = (names: ReturnType<typeof name>[], onLeft: string[] = [], minX = 0) => {
    const r = fitDotNames(names, new Set(onLeft), 12, 7, minX);
    return { left: [...r.left], hidden: [...r.hidden] };
  };

  it('moves the second of two overlapping names left, and hides the third', () => {
    expect(fit([name('a', 200), name('b', 202), name('c', 204)])).toEqual({ left: ['b'], hidden: ['c'] });
  });

  it('keeps the sides already chosen when nothing overlaps', () => {
    expect(fit([name('a', 200), name('b', 200, 140)], ['b'])).toEqual({ left: ['b'], hidden: [] });
  });

  it('never goes left past the edge of the map', () => {
    expect(fit([name('a', 20)], ['a'])).toEqual({ left: [], hidden: [] });
    expect(fit([name('a', 20), name('b', 22)])).toEqual({ left: [], hidden: ['b'] });
  });
});
