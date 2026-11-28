import { describe, expect, it } from 'vitest';
import { cityStyle, departmentLabel, departmentLabelMode, learnRiver, nameTownShown, regionLabelShown, riverLabelShown, riverTownStyle } from '../mapLabels';
import { learnSelection } from '../mapState';
import { OUTCOME_COLORS, departmentStyle, hueFill, layersShown, riverStyle } from '../mapStyle';
import { newPracticeRound } from '../round';
import { fr, pl, settingsOf, stateOf } from './fixtures';

const roundOf = (items: string[], patch = {}) => ({ ...newPracticeRound(1, items, () => 0), ...patch });

describe('department colours', () => {
  it('colours learn mode by region, or by own hue without regions', () => {
    expect(departmentStyle(stateOf(fr, { settings: { set: 'dep' } }), '29').fill).toBe(hueFill(fr.regionByKey.BRE.hue));
    const plCode = pl.departments[1].code;
    expect(departmentStyle(stateOf(pl, { settings: { set: 'dep' } }), plCode).fill).toBe(`hsl(${137.508 % 360} var(--rs) var(--rl))`);
  });

  it('greys departments outside the Area filter', () => {
    const s = departmentStyle(stateOf(fr, { settings: { set: 'dep', scope: 'IDF' } }), '29');
    expect(s).toMatchObject({ fill: 'var(--off)', out: true });
  });

  it('shows outcomes, the asked department and the locked pulse in practice', () => {
    const round = roundOf(['29', '56'], { current: '56', shown: { '29': 1 }, locked: true });
    const state = stateOf(fr, { settings: { set: 'dep', mode: 'practice', kind: 'find' }, round });
    expect(departmentStyle(state, '29').fill).toBe(OUTCOME_COLORS[1]);
    expect(departmentStyle(state, '56')).toMatchObject({ fill: 'var(--blue)', pulse: true });
  });

  it('strokes regions in their fill', () => {
    const s = departmentStyle(stateOf(fr, { settings: { set: 'reg' } }), '29');
    expect(s.stroke).toBe(s.fill);
  });

  it('colours phone zones by hue in learn mode', () => {
    const zone = fr.zoneOfDepartment['29'];
    expect(departmentStyle(stateOf(fr, { settings: { set: 'tel' } }), '29').fill).toBe(hueFill(fr.phoneZoneById[zone].hue));
    expect(layersShown(stateOf(fr, { settings: { set: 'tel' } }))).toEqual({ rivers: false, zones: true, prefixes: true, nameTowns: false });
  });
});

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

  it('shows the asked city as a big blue dot when naming it', () => {
    const c = fr.cities[0];
    const round = roundOf([c.id], { current: c.id });
    const s = cityStyle(stateOf(fr, { settings: { set: 'city', mode: 'practice', kind: 'name' }, round }), c.id);
    expect(s).toMatchObject({ dot: true, text: false, big: true, fill: 'var(--blue)' });
  });
});

describe('learnSelection', () => {
  it('defaults to the filtered river or the first pattern in learn mode', () => {
    expect(learnSelection(fr, settingsOf({ set: 'riv', river: 'r1' }), null)).toBe('r1');
    expect(learnSelection(pl, settingsOf({ set: 'nom' }), null)).toBe(pl.namePatterns[0].id);
    expect(learnSelection(fr, settingsOf({ set: 'dep' }), null)).toBeNull();
    expect(learnSelection(fr, settingsOf({ set: 'riv', river: 'r1' }), 'r2')).toBe('r2');
    expect(learnSelection(fr, settingsOf({ set: 'riv', river: 'r1', mode: 'practice' }), null)).toBeNull();
  });
});
