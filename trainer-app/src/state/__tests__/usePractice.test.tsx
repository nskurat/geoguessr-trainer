import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { kenya } from '../../data/kenya';
import { setLanguage } from '../../i18n';
import type { Cue } from '../../types/geo';
import { indexCountry } from '../../services/country/countryIndex';
import { haversineKm } from '../../services/geo/projection';
import type { Settings } from '../../services/practice/settings';
import { buildGeometry } from '../../services/trainer/geometry';
import { cityStyle, departmentLabel } from '../../services/trainer/mapLabels';
import { OUTCOME_COLORS, departmentStyle } from '../../services/trainer/mapStyle';
import { fakeBoxes, fr, stateOf } from '../../services/trainer/__tests__/fixtures';
import { usePractice } from '../usePractice';

const geometry = buildGeometry(fr, fakeBoxes(fr));
const origin = { x: 0, y: 0 };

/** A practice hook over `items`, with the trainer's clock: a right tap moves on by itself after a timer. */
function play(patch: Partial<Settings>, items: string[]) {
  const settings = stateOf(fr, { settings: { mode: 'practice', ...patch } }).settings;
  const hook = renderHook(() =>
    usePractice({ ix: fr, settings, geometry, progress: {}, record: () => {}, rng: () => 0 }),
  );
  act(() => hook.result.current.start(items));
  const practice = () => hook.result.current;
  const round = () => practice().round!;
  /** What the map shows of `u` right now. */
  const state = () => stateOf(fr, { settings, round: round() });
  const later = (ms = 1000) => act(() => void vi.advanceTimersByTime(ms));
  return { practice, round, state, later };
}

describe('usePractice: a missed item that comes back', () => {
  beforeEach(() => {
    setLanguage('en');
    vi.useFakeTimers();
  });
  afterEach(() => vi.useRealTimers());

  const items = ['29', '56', '22', '35', '44'];

  it('hides a missed department from the map until it is finished (find on map)', () => {
    const { practice, round, state, later } = play({ set: 'dep', kind: 'find' }, items);
    const missed = round().current!;
    const wrong = items.find((u) => u !== missed)!;
    const look = () => ({ fill: departmentStyle(state(), missed).fill, label: departmentLabel(state(), missed) });
    const unseen = { fill: 'var(--land)', label: null };

    // Three wrong taps lock the question; the red of the last one belongs to it only.
    for (let i = 0; i < 3; i++) act(() => practice().click(wrong, origin));
    expect(round().locked).toBe(true);
    expect(practice().flash).toBe(wrong);
    act(() => practice().click(missed, origin));
    expect(round().current).not.toBe(missed);
    expect(practice().flash).toBeNull();
    expect(round().queue).toContain(missed);
    expect(look()).toEqual(unseen);

    // The others are answered right; the missed one comes back and is not on the map.
    while (round().current !== missed) {
      act(() => practice().click(round().current, origin));
      later();
      expect(round().feedback).toBeNull();
      if (round().current !== missed) expect(look()).toEqual(unseen);
    }
    expect(round().queue).not.toContain(missed);
    expect(look()).toEqual(unseen);

    // Answered right on the retry: its answer shows at once and stays for the rest of the round.
    act(() => practice().click(missed, origin));
    expect(look().fill).toBe(OUTCOME_COLORS[0]);
    expect(look().label).not.toBeNull();
    later();
    expect(look().fill).toBe(OUTCOME_COLORS[0]);
    while (round().current) {
      act(() => practice().click(round().current, origin));
      later();
    }
    expect(look().fill).toBe(OUTCOME_COLORS[0]);
    expect(look().label).not.toBeNull();
  });

  it('writes no name on a department asked again (name it)', () => {
    const { practice, round, state, later } = play({ set: 'dep', kind: 'name' }, items);
    const missed = round().current!;
    const label = () => departmentLabel(state(), missed);
    expect(label()).toBeNull();

    // Two wrong choices miss it: the answer shows while the round waits, then goes.
    for (let i = 0; i < 2; i++) act(() => practice().choose(round().choices!.find((u) => u !== missed && !round().wrong.includes(u))!));
    expect(round().waiting).toBe(true);
    expect(label()).not.toBeNull();
    act(() => practice().next());
    expect(round().current).not.toBe(missed);
    expect(round().wrong).toEqual([]);
    expect(label()).toBeNull();

    while (round().current !== missed) {
      act(() => practice().choose(round().current!));
      later();
      expect(label()).toBeNull();
    }
    expect(round().feedback).toBeNull();
    expect(label()).toBeNull();

    act(() => practice().choose(missed));
    expect(label()).not.toBeNull();
    later();
    expect(label()).not.toBeNull();
  });

  it('takes a missed city off the map until it is finished (find by distance)', () => {
    const cities = fr.cities.slice(0, 5).map((c) => c.id);
    const { practice, round, state } = play({ set: 'city', kind: 'find' }, cities);
    const missed = round().current!;
    const target = fr.cityById[missed];
    const far = fr.cities.find((c) => haversineKm(c.lat, c.lon, target.lat, target.lon) > 300)!;
    const at = (id: string) => ({ x: geometry.pos[id][0], y: geometry.pos[id][1] });
    const look = () => cityStyle(state(), missed);

    act(() => practice().click(null, at(far.id)));
    expect(round().waiting).toBe(true);
    expect(round().guess).not.toBeNull();
    expect(look().dot).toBe(true);
    act(() => practice().next());
    expect(round().guess).toBeNull();
    expect(look()).toMatchObject({ dot: false, text: false, fill: '' });

    while (round().current !== missed) {
      act(() => practice().click(null, at(round().current!)));
      act(() => practice().next());
      if (round().current === missed) break;
      expect(look().dot).toBe(false);
    }
    expect(look()).toMatchObject({ dot: false, text: false, fill: '' });

    act(() => practice().click(null, at(missed)));
    expect(look().dot).toBe(true);
    act(() => practice().next());
    expect(look()).toMatchObject({ dot: true, text: true, fill: OUTCOME_COLORS[0] });
    while (round().current) {
      act(() => practice().click(null, at(round().current!)));
      act(() => practice().next());
    }
    expect(look()).toMatchObject({ dot: true, text: true, fill: OUTCOME_COLORS[0] });
  });

  it('keeps a missed city dot plain until it is finished (click the dot)', () => {
    const cities = fr.cities.slice(0, 5).map((c) => c.id);
    const { practice, round, state, later } = play({ set: 'city', kind: 'dot' }, cities);
    const missed = round().current!;
    const wrong = cities.find((u) => u !== missed)!;
    const plain = { dot: true, text: false, fill: '' };

    for (let i = 0; i < 3; i++) act(() => practice().click(wrong, origin));
    act(() => practice().click(missed, origin));
    expect(cityStyle(state(), missed)).toMatchObject(plain);

    while (round().current !== missed) {
      act(() => practice().click(round().current, origin));
      later();
      expect(round().feedback).toBeNull();
      expect(cityStyle(state(), missed)).toMatchObject(plain);
    }
    // Asked again: an unmarked dot, not the red one of the miss.
    expect(cityStyle(state(), missed)).toMatchObject(plain);
    act(() => practice().click(missed, origin));
    later();
    expect(cityStyle(state(), missed)).toMatchObject({ dot: true, text: true, fill: OUTCOME_COLORS[0] });
  });
});

describe('usePractice: country meta', () => {
  const photo = { file: 'A.jpg', author: 'Ann', licence: 'CC BY 4.0', licenceUrl: 'https://example.org' };
  const item = (id: string, category: string, core: string[], also: string[] = []) =>
    ({ id, category, name: id, look: '', alt: '', core, also, confidence: 'H', photos: [photo] }) as unknown as Cue;
  const cues = [item('b1', 'bollards', ['29'], ['56']), item('b2', 'bollards', ['22']), item('p1', 'poles', ['22'])];
  const ix = { ...fr, cues, cueById: Object.fromEntries(cues.map((c) => [c.id, c])) };

  beforeEach(() => setLanguage('en'));

  function meta() {
    const settings = stateOf(fr, { settings: { mode: 'practice', set: 'meta', kind: 'find' } }).settings;
    const hook = renderHook(() => usePractice({ ix, settings, geometry, progress: {}, record: () => {}, rng: () => 0 }));
    act(() => hook.result.current.start(['b1']));
    return { practice: () => hook.result.current, round: () => hook.result.current.round! };
  }

  it('compares a wrong tap and remembers it', () => {
    const { practice, round } = meta();
    act(() => practice().click('22', origin));
    expect(round().tries).toBe(1);
    expect(round().tapped).toBe('22');
    expect(round().feedback!.tone).toBe('no');
    expect(round().feedback!.text).toContain(fr.departmentByCode['22'].name);
    expect(round().feedback!.text).toContain('beside the photo');
  });

  it('says what a country has nothing of in the category', () => {
    const { practice, round } = meta();
    act(() => practice().click('35', origin));
    expect(round().tapped).toBe('35');
    expect(round().feedback!.text).toContain('Bollards');
  });

  it('treats an also country as a hint that spends no try', () => {
    const { practice, round } = meta();
    act(() => practice().click('56', origin));
    expect(round().tries).toBe(0);
    expect(round().tapped).toBeNull();
    expect(round().feedback).toMatchObject({ tone: 'hint' });
  });
});

describe('usePractice: a codes-only set (docs/specs/codes-only.md)', () => {
  it('spends no try on an edge county, then accepts a main one', () => {
    setLanguage('en');
    const ix = indexCountry(kenya, 'en');
    const code = (name: string) => ix.departments.find((d) => d.name === name)!.code;
    const settings = stateOf(ix, { settings: { set: 'tel', mode: 'practice', kind: 'find' } }).settings;
    const record = vi.fn();
    const { result } = renderHook(() =>
      usePractice({ ix, settings, geometry: buildGeometry(ix, fakeBoxes(ix)), progress: {}, record, rng: () => 0 }),
    );
    act(() => result.current.start(['k:801']));
    act(() => result.current.click(code('Kwale'), origin));
    expect(result.current.round!.tries).toBe(0);
    expect(result.current.round!.feedback!.text).toMatch(/part of Kwale/);
    act(() => result.current.click(code('Kilifi'), origin));
    expect(result.current.round!.outcome).toBe(0);
    expect(result.current.round!.feedback!.text).toContain('801 · Mombasa: Mombasa and Kilifi');
    expect(record).toHaveBeenCalledWith('tel|k:801', false);
  });
});
