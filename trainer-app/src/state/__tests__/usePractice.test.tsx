import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setLanguage } from '../../i18n';
import { de, settingsOf } from '../../services/trainer/__tests__/fixtures';
import { FLASH_MS, usePractice } from '../usePractice';

const road = (id: string) => ({ kind: 'road' as const, id });

function setup(kind: 'find' | 'name') {
  let clock = 10_000;
  const record = vi.fn();
  const view = renderHook(() =>
    usePractice({
      ix: de,
      settings: settingsOf({ set: 'road', mode: 'practice', kind }),
      geometry: null,
      progress: {},
      record,
      rng: () => 0.3,
      now: () => clock,
    }),
  );
  return { ...view, record, tick: (ms: number) => (clock += ms) };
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
