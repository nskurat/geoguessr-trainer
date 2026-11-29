import { describe, expect, it } from 'vitest';
import { france } from '../../../data/france';
import { poland } from '../../../data/poland';
import { buildGeometry, landGroups, parseViewBox, toBox, weightedCentre } from '../geometry';
import { de, fakeBoxes, fr } from './fixtures';

describe('outline', () => {
  it('parses the viewBox, defaulting to the artifact’s size', () => {
    expect(parseViewBox('0 0 100 50')).toEqual({ x: 0, y: 0, w: 100, h: 50 });
    expect(parseViewBox(undefined)).toEqual({ x: 0, y: 0, w: 613, h: 585 });
  });

  it('groups outlines by region, or in one group without regions', () => {
    const groups = landGroups(france);
    expect(groups.map((g) => g.region)).toEqual(france.regions!.map((r) => r.key));
    expect(groups.flatMap((g) => g.departments).length).toBe(france.departments.length);
    const pl = landGroups(poland);
    expect(pl.length).toBe(1);
    expect(pl[0].region).toBeUndefined();
  });

  it('weights centres by area', () => {
    const boxes = { a: toBox({ x: 0, y: 0, width: 2, height: 2 }), b: toBox({ x: 10, y: 0, width: 1, height: 1 }) };
    const c = weightedCentre(boxes, ['a', 'b', 'missing']);
    expect(c.x).toBeCloseTo((1 * 4 + 10.5 * 1) / 5);
  });
});

describe('buildGeometry', () => {
  const g = buildGeometry(fr, fakeBoxes(fr));

  it('places every city, river town and name town', () => {
    for (const p of [...fr.cities, ...fr.riverTowns, ...fr.nameTowns]) expect(g.pos[p.id]).toHaveLength(2);
  });

  it('puts labels at the department boxes, with the country’s nudges', () => {
    const l = g.departmentLabels.find((d) => d.code === '29')!;
    const nudge = france.departmentLabelOffsets?.['29'];
    expect(l.x).toBeCloseTo(g.boxes['29'].cx + (nudge?.dx ?? 0));
    expect(g.placed.size).toBe(fr.departments.length);
  });

  it('draws rivers with widths by length and a mid-course label', () => {
    for (const r of g.rivers) {
      expect(r.d.startsWith('M')).toBe(true);
      expect([2.1, 2.7, 3.4]).toContain(r.width);
    }
    expect(g.zoneLabels.length).toBe(fr.phoneZones.length);
  });
});

describe('buildGeometry: roads', () => {
  const g = buildGeometry(de, fakeBoxes(de));

  it('draws every road that has a course, with a bounding box and a path', () => {
    expect(g.roads.length).toBe(de.roads.length);
    const a7 = g.roadById.a7;
    expect(a7.class).toBe(1);
    expect(a7.d.startsWith('M')).toBe(true);
    expect(a7.bbox.w).toBeGreaterThan(0);
    expect(a7.bbox.h).toBeGreaterThan(0);
  });

  it('places the towns of roads apart from the other places', () => {
    for (const p of de.roadTowns) expect(g.roadTownPos[p.id]).toHaveLength(2);
  });

  it('has no roads for a country without them', () => {
    const f = buildGeometry(fr, fakeBoxes(fr));
    expect(f.roads).toEqual([]);
    expect(f.roadTownPos).toEqual({});
  });
});
