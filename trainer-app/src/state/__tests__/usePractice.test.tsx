import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLanguage } from '../../i18n';
import { haversineKm } from '../../services/geo/projection';
import type { Settings } from '../../services/practice/settings';
import { buildGeometry } from '../../services/trainer/geometry';
import { cityStyle, departmentLabel } from '../../services/trainer/mapLabels';
import { OUTCOME_COLORS, departmentStyle } from '../../services/trainer/mapStyle';
import { fakeBoxes, fr, de, settingsOf, stateOf } from '../../services/trainer/__tests__/fixtures';
import { FLASH_MS, usePractice } from '../usePractice';

const road = (id: string) => ({ kind: 'road' as const, id });

function setup(kind: 'find' | 'name') {
  let clock = 10_000;
  const record = vi.fn();
  const retried = vi.fn();
  const view = renderHook(() =>
    usePractice({
      ix: de,
      settings: settingsOf({ set: 'road', mode: 'practice', kind }),
      geometry: null,
      progress: {},
      record,
      retried,
      rng: () => 0.3,
      now: () => clock,
    }),
  );
  return { ...view, record, retried, tick: (ms: number) => (clock += ms) };
}

describe('usePractice: Roads', () => {
  beforeEach(() => setLanguage('en'));

  it('asks a find question with unlabelled lookalikes and times the search', () => {
    const { result, record, tick } = setup('find');
    act(() => result.current.start(['a7']));
    const r = result.current.round!;
    expect(r.current).toBe('a7');
    expect(r.decoys.length).toBeGreaterThanOrEqual(3);
    expect(r.decoys.length).toBeLessThanOrEqual(5);
    expect(r.decoys).not.toContain('a7');
    expect(r.shownAt).toBe(10_000);
    tick(3200);
    act(() => result.current.tapRoad(road('a7')));
    expect(result.current.round).toMatchObject({ current: null, times: [3200], score: 1 });
    expect(result.current.round!.feedback!.text).toBe('Correct! Found in 3 s');
    expect(record).toHaveBeenCalledWith('road|a7', false);
  });

  it('does not charge a tap on nothing, then hints after two misses and reveals after three', () => {
    const { result, record } = setup('find');
    act(() => result.current.start(['a7', 'a5']));
    const target = result.current.round!.current!;
    const wrong = ['a3', 'a9', 'a1'].filter((id) => id !== target);
    act(() => result.current.tapRoad({ kind: 'none' }));
    expect(result.current.round!.tries).toBe(0);
    act(() => result.current.tapRoad(road(wrong[0])));
    expect(result.current.flash).toBe(wrong[0]);
    expect(result.current.round).toMatchObject({ tries: 1, hint: null });
    act(() => result.current.tapRoad(road(wrong[1])));
    expect(result.current.round!.hint).toMatch(/\.$/);
    expect(result.current.round!.pulse.length).toBeGreaterThan(0);
    expect(result.current.round!.locked).toBe(false);
    act(() => result.current.tapRoad(road(wrong[0])));
    expect(result.current.round).toMatchObject({ tries: 3, locked: true, current: target });
    expect(record).not.toHaveBeenCalled();
    // Tapping elsewhere does nothing; the revealed road moves on, as a miss.
    act(() => result.current.tapRoad(road(wrong[1])));
    expect(result.current.round!.current).toBe(target);
    act(() => result.current.tapRoad(road(target)));
    expect(record).toHaveBeenCalledWith(`road|${target}`, true);
    expect(result.current.round!.first[target]).toBe(3);
    expect(result.current.round!.current).not.toBe(target);
  });

  it('counts a revealed road continued with Next as missed', () => {
    const { result, record } = setup('find');
    act(() => result.current.start(['a7']));
    for (const id of ['a3', 'a9', 'a1']) act(() => result.current.tapRoad(road(id)));
    expect(result.current.round!.locked).toBe(true);
    act(() => result.current.next());
    expect(record).toHaveBeenCalledWith('road|a7', true);
    // A missed road comes back later in the round, as the other sets' misses do.
    expect(result.current.round).toMatchObject({ current: 'a7', tries: 0, locked: false, repeats: { a7: 1 } });
  });

  it('reports a right answer on a retry, and only that', () => {
    const { result, record, retried } = setup('find');
    act(() => result.current.start(['a7']));
    for (const id of ['a3', 'a9', 'a1']) act(() => result.current.tapRoad(road(id)));
    act(() => result.current.next());
    expect(retried).not.toHaveBeenCalled();
    act(() => result.current.tapRoad(road('a7')));
    expect(retried).toHaveBeenCalledWith('road|a7');
    expect(record).toHaveBeenCalledTimes(1);
  });

  it('clears the previous wrong-road flash when advancing from a revealed question', () => {
    const { result } = setup('find');
    act(() => result.current.start(['a7', 'a5']));
    const target = result.current.round!.current!;
    const wrong = ['a3', 'a9', 'a1', 'a7', 'a5'].filter((id) => id !== target).slice(0, 3);
    for (const id of wrong) act(() => result.current.tapRoad(road(id)));
    expect(result.current.round!.locked).toBe(true);
    expect(result.current.flash).toBe(wrong[2]);
    act(() => result.current.tapRoad(road(target)));
    expect(result.current.round!.current).not.toBe(target);
    expect(result.current.flash).toBeNull();
  });

  it('moves on by itself after a right tap, and the flash goes out', () => {
    vi.useFakeTimers();
    try {
      const { result } = setup('find');
      act(() => result.current.start(['a7', 'a5']));
      act(() => result.current.tapRoad(road('a3')));
      expect(result.current.flash).toBe('a3');
      act(() => void vi.advanceTimersByTime(FLASH_MS));
      expect(result.current.flash).toBeNull();
      act(() => result.current.tapRoad(road(result.current.round!.current!)));
      expect(result.current.round!.current).toBeNull();
      act(() => void vi.advanceTimersByTime(900));
      expect(result.current.round!.current).not.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('offers 4–5 options for a name question and takes the road number as the answer', () => {
    const { result, record } = setup('name');
    act(() => result.current.start(['a7']));
    const r = result.current.round!;
    expect(r.choices!.length).toBeGreaterThanOrEqual(4);
    expect(r.choices!.length).toBeLessThanOrEqual(5);
    expect(r.choices).toContain('a7');
    act(() => result.current.choose('a7'));
    expect(result.current.round).toMatchObject({ waiting: true, score: 1 });
    expect(record).toHaveBeenCalledWith('road|a7', false);
  });

  it('ignores a find tap in a name question', () => {
    const { result } = setup('name');
    act(() => result.current.start(['a7']));
    act(() => result.current.tapRoad(road('a7')));
    expect(result.current.round!.current).toBe('a7');
    expect(result.current.round!.tries).toBe(0);
  });
});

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
