import { describe, expect, it } from 'vitest';
import { OUTCOME_COLORS, departmentStyle, hueFill, layersShown, learnPattern, ownHue, riverStyle } from '../mapStyle';
import { newPracticeRound } from '../round';
import { de, fr, pl, stateOf } from './fixtures';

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
    expect(layersShown(stateOf(fr, { settings: { set: 'tel' } }))).toEqual({ rivers: false, zones: true, prefixes: true, nameTowns: false, roads: false });
  });
});

describe('the Roads set', () => {
  it('draws the land plain, without region hues, and shows the road layer', () => {
    const code = de.departments[0].code;
    expect(departmentStyle(stateOf(de, { settings: { set: 'road' } }), code).fill).toBe('var(--land)');
    expect(departmentStyle(stateOf(de, { settings: { set: 'dep' } }), code).fill).not.toBe('var(--land)');
    expect(layersShown(stateOf(de, { settings: { set: 'road' } })).roads).toBe(true);
    expect(layersShown(stateOf(de, { settings: { set: 'dep' } })).roads).toBe(false);
  });

  it('does not grey the land by a stale Area in Learn, but does in Practice', () => {
    const region = de.regions[0].key;
    const other = de.departments.find((d) => d.region !== region)!.code;
    expect(departmentStyle(stateOf(de, { settings: { set: 'road', scope: region } }), other).out).toBe(false);
    const practice = stateOf(de, { settings: { set: 'road', mode: 'practice', scope: region } });
    expect(departmentStyle(practice, other).out).toBe(true);
  });

  it('never colours or pulses a department for a road question', () => {
    const code = de.departments[0].code;
    const round = roundOf([code], { current: code, shown: { [code]: 1 }, locked: true });
    const s = departmentStyle(stateOf(de, { settings: { set: 'road', mode: 'practice' }, round }), code);
    expect(s).toMatchObject({ fill: 'var(--land)', pulse: false });
  });
});

describe('river colours', () => {
  it('highlights the river learnt and the river asked about', () => {
    const r = fr.rivers[0];
    expect(riverStyle(stateOf(fr, { settings: { set: 'riv', river: r.id } }), r.id)).toMatchObject({ color: 'var(--hl)', highlighted: true });
    expect(riverStyle(stateOf(fr, { settings: { set: 'riv' } }), r.id).color).toBe('');
    const round = roundOf([r.id], { current: r.id, locked: true });
    const asked = riverStyle(stateOf(fr, { settings: { set: 'riv', mode: 'practice', kind: 'find' }, round }), r.id);
    expect(asked).toMatchObject({ highlighted: true, pulse: true });
  });

  it('shows outcomes of answered rivers', () => {
    const [a, b] = fr.rivers;
    const round = roundOf([a.id, b.id], { current: b.id, shown: { [a.id]: 2 } });
    expect(riverStyle(stateOf(fr, { settings: { set: 'riv', mode: 'practice', kind: 'find' }, round }), a.id).color).toBe(OUTCOME_COLORS[2]);
  });
});

describe('learn pattern and own hues', () => {
  it('picks the selected pattern, none for a selected department, else the first', () => {
    const p = pl.namePatterns[1];
    expect(learnPattern(stateOf(pl, { selected: p.id }))).toBe(p);
    expect(learnPattern(stateOf(pl, { selected: pl.departments[0].code }))).toBeNull();
    expect(learnPattern(stateOf(pl))).toBe(pl.namePatterns[0]);
  });

  it('steps own hues by the golden angle', () => {
    expect(ownHue(stateOf(pl), pl.departments[0].code)).toBe(0);
    expect(ownHue(stateOf(pl), pl.departments[2].code)).toBeCloseTo((2 * 137.508) % 360);
  });
});
