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
import type { PracticeRound } from '../round';
import { de, fr, pl, retryStages, roundOf, stateOf } from './fixtures';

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

describe('a missed item that is due again', () => {
  const [r0, r1, r2, r3, r4] = fr.rivers.map((r) => r.id);
  const [t0, t1, t2, t3, t4] = fr.riverTowns.map((t) => t.id);
  const [c0, c1, c2, c3, c4] = fr.cities.map((c) => c.id);
  const dep = retryStages('29', ['56', '22', '35', '44']);
  const region = retryStages('BRE', ['IDF', 'PAC', 'OCC', 'NOR']);
  const river = retryStages(r0, [r1, r2, r3, r4]);
  const town = retryStages(t0, [t1, t2, t3, t4]);
  const city = retryStages(c0, [c1, c2, c3, c4]);

  /** The moments, in order: answer on screen, moved on, asked again, answer on the retry, finished, out of repeats. */
  const tapped = (x: ReturnType<typeof retryStages>) => [x.missedTap, x.movedOn, x.retry, x.rightTap, x.finished, x.outOfRepeats];
  const chosen = (x: ReturnType<typeof retryStages>) => [x.missedWait, x.movedOn, x.retry, x.rightWait, x.finished, x.outOfRepeats];
  const set = { mode: 'practice' as const };

  it('labels a department only for its answer on screen and once finished (find on map)', () => {
    const label = (round: PracticeRound) => departmentLabel(stateOf(fr, { settings: { ...set, set: 'dep', kind: 'find' }, round }), '29');
    expect(tapped(dep).map(label)).toEqual(['29 Finistère', null, null, '29 Finistère', '29 Finistère', '29 Finistère']);
  });

  it('does not write the name on a department asked again (name it)', () => {
    const label = (round: PracticeRound) => departmentLabel(stateOf(fr, { settings: { ...set, set: 'dep', kind: 'name' }, round }), '29');
    expect(chosen(dep).map(label)).toEqual(['29 Finistère', null, null, '29 Finistère', '29 Finistère', '29 Finistère']);
  });

  it('labels a region only for its answer on screen and once finished', () => {
    for (const kind of ['find', 'name'] as const) {
      const shown = (round: PracticeRound) => regionLabelShown(stateOf(fr, { settings: { ...set, set: 'reg', kind }, round }), 'BRE');
      expect((kind === 'find' ? tapped(region) : chosen(region)).map(shown)).toEqual([true, false, false, true, true, true]);
    }
  });

  it('labels a river only for its answer on screen and once finished', () => {
    for (const kind of ['find', 'name'] as const) {
      const shown = (round: PracticeRound) => riverLabelShown(stateOf(fr, { settings: { ...set, set: 'riv', kind }, round }), r0);
      expect((kind === 'find' ? tapped(river) : chosen(river)).map(shown)).toEqual([true, false, false, true, true, true]);
    }
  });

  it('draws a river town again only once finished (place the town)', () => {
    const look = (round: PracticeRound) => riverTownStyle(stateOf(fr, { settings: { ...set, set: 'riv', kind: 'town' }, round }), t0);
    const hidden = { show: false, fill: '' };
    expect(chosen(town).map(look)).toEqual([
      // The placed town is drawn by the distance mark meanwhile.
      { show: false, fill: OUTCOME_COLORS[3] },
      hidden,
      hidden,
      { show: false, fill: OUTCOME_COLORS[0] },
      { show: true, fill: OUTCOME_COLORS[0] },
      { show: true, fill: OUTCOME_COLORS[3] },
    ]);
  });

  it('takes the dot, name and colour of a missed city off the map until it is finished (find by distance)', () => {
    const look = (round: PracticeRound) => cityStyle(stateOf(fr, { settings: { ...set, set: 'city', kind: 'find' }, round }), c0);
    const none = { dot: false, text: false, big: false, pulse: false, fill: '' };
    expect(chosen(city).map(look)).toEqual([
      { ...none, dot: true },
      none,
      none,
      { ...none, dot: true },
      { ...none, dot: true, text: true, fill: OUTCOME_COLORS[0] },
      { ...none, dot: true, text: true, fill: OUTCOME_COLORS[3] },
    ]);
    expect(look(city.rightFirst)).toMatchObject({ dot: true, text: true, fill: OUTCOME_COLORS[0] });
  });

  it('keeps the dot of a missed city plain until it is finished (click the dot)', () => {
    const look = (round: PracticeRound) => cityStyle(stateOf(fr, { settings: { ...set, set: 'city', kind: 'dot' }, round }), c0);
    const plain = { dot: true, text: false, big: false, pulse: false, fill: '' };
    expect(tapped(city).map(look)).toEqual([
      { ...plain, text: true, fill: OUTCOME_COLORS[3] },
      plain,
      plain,
      { ...plain, text: true, fill: OUTCOME_COLORS[0] },
      { ...plain, text: true, fill: OUTCOME_COLORS[0] },
      { ...plain, text: true, fill: OUTCOME_COLORS[3] },
    ]);
  });

  it('shows a missed city only as the blue asked dot until it is finished (name it)', () => {
    const look = (round: PracticeRound) => cityStyle(stateOf(fr, { settings: { ...set, set: 'city', kind: 'name' }, round }), c0);
    const asked = { dot: true, text: false, big: true, pulse: false, fill: 'var(--blue)' };
    expect(chosen(city).map(look)).toEqual([
      asked,
      { dot: false, text: false, big: false, pulse: false, fill: '' },
      asked,
      asked,
      { dot: true, text: true, big: false, pulse: false, fill: OUTCOME_COLORS[0] },
      { dot: true, text: true, big: false, pulse: false, fill: OUTCOME_COLORS[3] },
    ]);
  });
});
