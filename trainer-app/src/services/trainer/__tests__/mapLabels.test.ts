import { describe, expect, it } from 'vitest';
import {
  cityStyle,
  departmentLabel,
  departmentLabelMode,
  learnRiver,
  nameTownShown,
  regionLabelShown,
  riverLabelShown,
  riverTownStyle,
} from '../mapLabels';
import { OUTCOME_COLORS, riverStyle } from '../mapStyle';
import { newPracticeRound } from '../round';
import { de, fr, pl, stateOf } from './fixtures';

const roundOf = (items: string[], patch = {}) => ({ ...newPracticeRound(1, items, () => 0), ...patch });

describe('labels', () => {
  it('switches department labels from numbers to names when zoomed in', () => {
    expect(departmentLabelMode(stateOf(fr, { settings: { set: 'dep' }, z: 1 }))).toBe('num');
    expect(departmentLabelMode(stateOf(fr, { settings: { set: 'dep' }, z: 3 }))).toBe('name');
    expect(departmentLabelMode(stateOf(pl, { settings: { set: 'dep' } }))).toBe('name');
    expect(departmentLabel(stateOf(fr, { settings: { set: 'dep' } }), '29')).toBe('29');
    expect(departmentLabel(stateOf(fr, { settings: { set: 'reg' } }), '29')).toBeNull();
  });

  it('labels answered departments in practice only', () => {
    const round = roundOf(['29', '56'], { current: '56', shown: { '29': 0 } });
    const state = stateOf(fr, { settings: { set: 'dep', mode: 'practice' }, round });
    expect(departmentLabel(state, '29')).toBe('29 Finistère');
    expect(departmentLabel(state, '56')).toBeNull();
  });

  it('shows region and river labels in learn mode', () => {
    expect(regionLabelShown(stateOf(fr, { settings: { set: 'reg' } }), 'BRE')).toBe(true);
    expect(regionLabelShown(stateOf(fr, { settings: { set: 'dep' } }), 'BRE')).toBe(false);
    expect(riverLabelShown(stateOf(fr, { settings: { set: 'riv' } }), 'r0')).toBe(true);
  });

  it('shows the towns of the river learnt', () => {
    const r = fr.rivers[0];
    const state = stateOf(fr, { settings: { set: 'riv', river: r.id } });
    expect(learnRiver(state)).toBe(r.id);
    expect(riverTownStyle(state, r.towns[0]).show).toBe(true);
    expect(riverStyle(state, r.id).highlighted).toBe(true);
    expect(riverStyle(state, fr.rivers[1].id).highlighted).toBe(false);
  });

  it('shows the first pattern’s towns by default (place names)', () => {
    const p = pl.namePatterns[0];
    const town = pl.nameTowns.find((t) => t.pattern === p.id && !t.extra)!;
    expect(nameTownShown(stateOf(pl, { settings: { set: 'nom' } }), town.id)).toBe(true);
  });

  it('labels big cities when zoomed out, all when zoomed in', () => {
    const big = fr.cities.find((c) => c.tier === 1)!;
    const small = fr.cities.find((c) => c.tier !== 1)!;
    const out = stateOf(fr, { settings: { set: 'city' }, z: 1 });
    expect(cityStyle(out, big.id)).toMatchObject({ dot: true, text: true });
    expect(cityStyle(out, small.id)).toMatchObject({ dot: true, text: false });
    expect(cityStyle(stateOf(fr, { settings: { set: 'city' }, z: 2 }), small.id).text).toBe(true);
  });

  it('draws only the big cities, named, behind the roads', () => {
    const big = de.cities.find((c) => c.tier === 1)!;
    const small = de.cities.find((c) => c.tier !== 1)!;
    for (const mode of ['learn', 'practice'] as const) {
      const s = stateOf(de, { settings: { set: 'road', mode }, z: 1 });
      expect(cityStyle(s, big.id)).toMatchObject({ dot: true, text: true, big: false, pulse: false });
      expect(cityStyle(s, small.id)).toMatchObject({ dot: false, text: false });
    }
  });

  it('shows the asked city as a big blue dot when naming it', () => {
    const c = fr.cities[0];
    const round = roundOf([c.id], { current: c.id });
    const s = cityStyle(stateOf(fr, { settings: { set: 'city', mode: 'practice', kind: 'name' }, round }), c.id);
    expect(s).toMatchObject({ dot: true, text: false, big: true, fill: 'var(--blue)' });
  });
});

describe('labels in practice', () => {
  it('honours the Labels setting and the Area filter', () => {
    expect(departmentLabel(stateOf(fr, { settings: { set: 'dep', labels: 'off' } }), '29')).toBeNull();
    expect(departmentLabel(stateOf(fr, { settings: { set: 'dep', labels: 'name' } }), '29')).toBe('Finistère');
    expect(departmentLabel(stateOf(fr, { settings: { set: 'dep', scope: 'IDF' } }), '29')).toBeNull();
    expect(departmentLabelMode(stateOf(pl, { settings: { set: 'dep', labels: 'off' } }))).toBe('off');
  });

  it('labels regions and rivers once answered', () => {
    const round = roundOf(['BRE', 'IDF'], { current: 'IDF', shown: { BRE: 0 } });
    const state = stateOf(fr, { settings: { set: 'reg', mode: 'practice' }, round });
    expect(regionLabelShown(state, 'BRE')).toBe(true);
    expect(regionLabelShown(state, 'IDF')).toBe(false);
    const r = fr.rivers[0];
    const rivers = roundOf([r.id], { current: r.id });
    expect(riverLabelShown(stateOf(fr, { settings: { set: 'riv', mode: 'practice', kind: 'find' }, round: rivers }), r.id)).toBe(false);
  });

  it('reveals the rivers of a placed river town', () => {
    const town = fr.riverTowns[0];
    const round = roundOf([town.id], { current: town.id, waiting: true });
    const state = stateOf(fr, { settings: { set: 'riv', mode: 'practice', kind: 'town' }, round });
    for (const id of town.rivers) expect(riverLabelShown(state, id)).toBe(true);
    // The town itself is drawn by the distance mark, not as a dot.
    expect(riverTownStyle(state, town.id).show).toBe(false);
  });

  it('colours answered river towns and cities by outcome', () => {
    const [a, b] = fr.riverTowns;
    const round = roundOf([a.id, b.id], { current: b.id, shown: { [a.id]: 1 } });
    expect(riverTownStyle(stateOf(fr, { settings: { set: 'riv', mode: 'practice', kind: 'town' }, round }), a.id)).toEqual({
      show: true,
      fill: OUTCOME_COLORS[1],
    });
    const [c, d] = fr.cities;
    const cities = roundOf([c.id, d.id], { current: d.id, shown: { [c.id]: 3 } });
    expect(cityStyle(stateOf(fr, { settings: { set: 'city', mode: 'practice', kind: 'dot' }, round: cities }), c.id)).toMatchObject({
      dot: true,
      text: true,
      fill: OUTCOME_COLORS[3],
    });
  });

  it('pulses the asked dot once locked', () => {
    const c = fr.cities[0];
    const round = roundOf([c.id], { current: c.id, locked: true });
    expect(cityStyle(stateOf(fr, { settings: { set: 'city', mode: 'practice', kind: 'dot' }, round }), c.id)).toMatchObject({
      big: true,
      pulse: true,
    });
  });

  it('shows the placed name town only after answering', () => {
    const t = pl.nameTowns[0];
    const waiting = roundOf([t.id], { current: t.id, waiting: true });
    const asking = roundOf([t.id], { current: t.id });
    const s = { set: 'nom' as const, mode: 'practice' as const, kind: 'town' as const };
    expect(nameTownShown(stateOf(pl, { settings: s, round: waiting }), t.id)).toBe(true);
    expect(nameTownShown(stateOf(pl, { settings: s, round: asking }), t.id)).toBe(false);
    expect(learnRiver(stateOf(fr, { settings: { set: 'riv', mode: 'practice' } }))).toBeNull();
  });
});
