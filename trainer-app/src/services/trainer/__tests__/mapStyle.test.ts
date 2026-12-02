import { describe, expect, it } from 'vitest';
import { OUTCOME_COLORS, departmentStyle, hueFill, layersShown, learnPattern, ownHue, riverStyle } from '../mapStyle';
import type { PracticeRound } from '../round';
import { de, fr, pl, retryStages, roundOf, stateOf } from './fixtures';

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

describe('a missed item that is due again', () => {
  const land = 'var(--land)';
  const blue = 'var(--blue)';
  const hl = 'var(--hl)';
  const [r0, r1, r2, r3, r4] = fr.rivers.map((r) => r.id);
  const dep = retryStages('29', ['56', '22', '35', '44']);
  const region = retryStages('BRE', ['IDF', 'PAC', 'OCC', 'NOR']);
  const river = retryStages(r0, [r1, r2, r3, r4]);

  /** The look of `id` at each moment, in the order of the rounds. */
  const looks = (look: (round: PracticeRound) => string, rounds: PracticeRound[]) => rounds.map(look);

  it('colours a department on the map only for its answer on screen and once finished (find on map)', () => {
    const fill = (round: PracticeRound) =>
      departmentStyle(stateOf(fr, { settings: { set: 'dep', mode: 'practice', kind: 'find' }, round }), '29').fill;
    expect(looks(fill, [dep.missedTap, dep.movedOn, dep.retry, dep.rightTap, dep.finished, dep.outOfRepeats])).toEqual([
      OUTCOME_COLORS[3],
      land,
      land,
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[3],
    ]);
    expect(fill(dep.rightFirst)).toBe(OUTCOME_COLORS[0]);
  });

  it('shows no trace of a department that is asked again, except the blue of the asked one (name it)', () => {
    const fill = (round: PracticeRound) =>
      departmentStyle(stateOf(fr, { settings: { set: 'dep', mode: 'practice', kind: 'name' }, round }), '29').fill;
    expect(looks(fill, [dep.missedWait, dep.movedOn, dep.retry, dep.rightWait, dep.finished, dep.outOfRepeats])).toEqual([
      blue,
      land,
      blue,
      blue,
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[3],
    ]);
  });

  it('keeps a missed region blank until it is finished (regions)', () => {
    const fill = (kind: 'find' | 'name', round: PracticeRound) =>
      departmentStyle(stateOf(fr, { settings: { set: 'reg', mode: 'practice', kind }, round }), '29').fill;
    expect([region.missedTap, region.movedOn, region.retry, region.finished, region.outOfRepeats].map((r) => fill('find', r))).toEqual([
      OUTCOME_COLORS[3],
      land,
      land,
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[3],
    ]);
    expect([region.missedWait, region.movedOn, region.retry, region.finished, region.outOfRepeats].map((r) => fill('name', r))).toEqual([
      blue,
      land,
      blue,
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[3],
    ]);
  });

  it('keeps a missed department blank in the phone-zone name-it question until it is finished', () => {
    const fill = (round: PracticeRound) =>
      departmentStyle(stateOf(fr, { settings: { set: 'tel', mode: 'practice', kind: 'name' }, round }), '29').fill;
    expect(looks(fill, [dep.missedWait, dep.movedOn, dep.retry, dep.finished, dep.outOfRepeats])).toEqual([
      blue,
      land,
      blue,
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[3],
    ]);
  });

  it('colours a missed river only for its answer on screen and once finished (find on map)', () => {
    const color = (round: PracticeRound) =>
      riverStyle(stateOf(fr, { settings: { set: 'riv', mode: 'practice', kind: 'find' }, round }), r0).color;
    expect(looks(color, [river.missedTap, river.movedOn, river.retry, river.rightTap, river.finished, river.outOfRepeats])).toEqual([
      OUTCOME_COLORS[3],
      '',
      '',
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[3],
    ]);
  });

  it('shows no trace of a river that is asked again, except the highlight of the asked one (name it)', () => {
    const color = (round: PracticeRound) =>
      riverStyle(stateOf(fr, { settings: { set: 'riv', mode: 'practice', kind: 'name' }, round }), r0).color;
    expect(looks(color, [river.missedWait, river.movedOn, river.retry, river.finished, river.outOfRepeats])).toEqual([
      hl,
      '',
      hl,
      OUTCOME_COLORS[0],
      OUTCOME_COLORS[3],
    ]);
  });
});
