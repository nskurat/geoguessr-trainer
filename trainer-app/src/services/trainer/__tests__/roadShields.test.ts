import { describe, expect, it } from 'vitest';
import { buildGeometry, parseViewBox } from '../geometry';
import { blankRef, cityBoxes, roadShieldMarks, shieldLayout, shieldWidth } from '../roadShields';
import { germany } from '../../../data/germany';
import { roadViewState } from '../roadView';
import { fitRoad, screenScale } from '../view';
import { de, fakeBoxes, stateOf } from './fixtures';

const geometry = buildGeometry(de, fakeBoxes(de));
const full = parseViewBox(germany.outline.viewBox);
const size = { width: 800, height: 600 };
const layout = shieldLayout(false);

const marks = (settings: object, view = full, extra: object = {}) =>
  roadShieldMarks({ state: stateOf(de, { settings: { set: 'road', ...settings }, ...extra }), geometry, full, view, size, layout, flash: null });

describe('shield layout', () => {
  it('is smaller and fewer on phones', () => {
    expect(shieldLayout(true)).toMatchObject({ fontSize: 10, spacing: 160, max: 10 });
    expect(shieldLayout(false)).toMatchObject({ fontSize: 11, spacing: 220, max: 20 });
  });

  it('sizes a shield by its number', () => {
    expect(shieldWidth('A 7', layout)).toBeLessThan(shieldWidth('A 100', layout));
    expect(shieldWidth('A 7', layout)).toBeGreaterThan(20);
  });
});

describe('roadShieldMarks', () => {
  it('puts class 1 shields on the full view, at most the layout allows, each with the network colour', () => {
    const list = marks({ mode: 'learn' });
    expect(list.length).toBeGreaterThan(3);
    expect(list.length).toBeLessThanOrEqual(layout.max);
    for (const m of list) {
      expect(de.roadById[m.id].class).toBe(1);
      expect(m.ref).toBe(de.roadById[m.id].ref);
      expect(m.style).toBe('blue');
      expect(m.at).toHaveLength(2);
      expect(m.height).toBe(layout.height);
    }
    expect(new Set(list.map((m) => m.id)).size).toBeGreaterThan(3);
  });

  it('draws none with labels off in Learn, or without a size', () => {
    expect(marks({ mode: 'learn', labels: 'off' })).toEqual([]);
    expect(
      roadShieldMarks({ state: stateOf(de, { settings: { set: 'road' } }), geometry, full, view: full, size: { width: 0, height: 0 }, layout, flash: null }),
    ).toEqual([]);
  });

  it('is empty outside the Roads set', () => {
    expect(marks({ set: 'dep' })).toEqual([]);
  });

  it('gives the selected road a shield on any zoom, even before its class is drawn', () => {
    const a44 = geometry.roadById[de.roads.find((r) => r.class === 2)!.id];
    const view = fitRoad(a44.bbox);
    const id = a44.id;
    const list = marks({ mode: 'learn' }, view, { selected: id });
    expect(list.some((m) => m.id === id)).toBe(true);
  });

  it('keeps clear of the tier-1 cities and their names', () => {
    const state = stateOf(de, { settings: { set: 'road', mode: 'learn' } });
    const z = screenScale(size, full);
    const { visible } = roadViewState(geometry.projection, full, full, size);
    const avoid = cityBoxes(state, geometry, [visible.x, visible.y], z);
    expect(avoid.length).toBeGreaterThanOrEqual(de.cities.filter((c) => c.tier === 1).length);
    for (const m of marks({ mode: 'learn' })) {
      const x = (m.at[0] - visible.x) * z;
      const y = (m.at[1] - visible.y) * z;
      for (const a of avoid) {
        const apart = Math.abs(a.x - x) * 2 >= a.width + m.width || Math.abs(a.y - y) * 2 >= a.height + m.height;
        expect(apart).toBe(true);
      }
    }
  });
});

describe('blankRef', () => {
  it('keeps the network prefix and a question mark', () => {
    expect(blankRef('A 7')).toBe('A ?');
    expect(blankRef('PE-1N')).toBe('PE-?');
    expect(blankRef('A 115')).toBe('A ?');
  });
});

describe('roadShieldMarks: practice', () => {
  const round = (patch: object) => ({
    settings: { mode: 'practice', kind: 'find' },
    round: { current: 'a7', last: 'a7', decoys: [], pulse: [], locked: false, waiting: false, shown: {}, ...patch } as never,
  });

  it('leaves the target and its decoys without shields in a find question', () => {
    const decoy = de.roads.find((r) => r.class === 1 && r.id !== 'a7')!.id;
    const list = marks(round({ decoys: [decoy] }).settings, full, { round: round({ decoys: [decoy] }).round });
    expect(list.some((m) => m.id === 'a7' || m.id === decoy)).toBe(false);
    expect(list.length).toBeGreaterThan(0);
  });

  it('gives the revealed target its shield first', () => {
    const r = round({ locked: true });
    const list = marks(r.settings, full, { round: r.round });
    expect(list[0].id).toBe('a7');
  });

  it('places blank candidates first, whatever the budget', () => {
    const decoy = de.roads.find((r) => r.class === 1 && r.id !== 'a7')!.id;
    const r = round({ decoys: [decoy], findStep: 'road' });
    const tight = { ...layout, max: 2 };
    const list = roadShieldMarks({
      state: stateOf(de, { settings: { set: 'road', ...r.settings } as never, round: r.round }),
      geometry, full, view: full, size, layout: tight, flash: null,
    });
    const blanks = list.filter((m) => m.blank);
    expect(blanks.map((m) => m.id).sort()).toEqual(['a7', decoy].sort());
    for (const m of blanks) expect(m.ref).toBe('A ?');
    expect(list[0].blank).toBe(true);
  });
});
