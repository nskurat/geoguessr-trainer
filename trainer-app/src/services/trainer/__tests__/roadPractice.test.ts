import { describe, expect, it, vi } from 'vitest';
import type { Outcome } from '../../../types/trainer';
import { FIND_ADVANCE_MS, roadFindStep, roundKm } from '../roadPractice';
import { newPracticeRound, type PracticeRound } from '../round';
import { de } from './fixtures';

const base = (patch: Partial<PracticeRound> = {}): PracticeRound => ({
  ...newPracticeRound(1, ['a7', 'a5'], () => 0),
  current: 'a7',
  last: 'a7',
  shownAt: 1000,
  ...patch,
});
const finish = () => vi.fn<(r: PracticeRound, o: Outcome) => void>();
const road = (id: string) => ({ kind: 'road' as const, id });

describe('roadFindStep: neutral taps', () => {
  it('costs no attempt, and says why', () => {
    const f = finish();
    const none = roadFindStep(de, base(), { kind: 'none' }, 2000, f);
    expect(none.round).toMatchObject({ tries: 0, nudge: 'none', feedback: null });
    const zoom = roadFindStep(de, base({ tries: 1 }), { kind: 'zoom' }, 2000, f);
    expect(zoom.round).toMatchObject({ tries: 1, nudge: 'zoom' });
    expect(zoom.flash).toBeNull();
    expect(f).not.toHaveBeenCalled();
  });

  it('clears an earlier wrong-road line, keeps the hint', () => {
    const r = base({ tries: 2, hint: 'h', feedback: { text: 'That’s the A 5.', tone: 'no' } });
    expect(roadFindStep(de, r, { kind: 'none' }, 2000, finish()).round).toMatchObject({ feedback: null, hint: 'h' });
  });

  it('does not change the round it was given', () => {
    const r = base();
    roadFindStep(de, r, { kind: 'none' }, 2000, finish());
    expect(r.nudge).toBeNull();
  });
});

describe('roadFindStep: a right tap', () => {
  it('records the outcome by tries, times the search and moves on by itself', () => {
    const f = finish();
    const { round } = roadFindStep(de, base(), road('a7'), 5400, f);
    expect(f).toHaveBeenCalledWith(expect.objectContaining({ id: 1 }), 0);
    expect(round).toMatchObject({
      current: null,
      last: 'a7',
      times: [4400],
      pending: { action: 'next', ms: FIND_ADVANCE_MS.first },
      feedback: { text: 'Correct! Found in 4 s', tone: 'ok' },
    });
  });

  it('is slower to move on, and says the try, after a miss', () => {
    const f = finish();
    const { round } = roadFindStep(de, base({ tries: 1, pulse: ['a5'] }), road('a7'), 1200, f);
    expect(f).toHaveBeenCalledWith(expect.anything(), 1);
    expect(round.feedback).toEqual({ text: 'Got it on try 2. Found in 1 s', tone: 'mid' });
    expect(round.pending?.ms).toBe(FIND_ADVANCE_MS.later);
    expect(round.pulse).toEqual([]);
  });

  it('records the outcome while the target is still the current question', () => {
    let seen: string | null = null;
    roadFindStep(de, base(), road('a7'), 2000, (r) => (seen = r.current));
    expect(seen).toBe('a7');
  });
});

describe('roadFindStep: wrong roads', () => {
  it('flashes the road tapped and names it, no hint yet', () => {
    const { round, flash } = roadFindStep(de, base(), road('a5'), 2000, finish());
    expect(flash).toBe('a5');
    expect(round).toMatchObject({ tries: 1, hint: null, locked: false, feedback: { text: 'That’s the A 5.', tone: 'no' } });
    expect(round.pulse).toEqual([]);
  });

  it('gives the pattern hint after the second miss and pulses the neighbours', () => {
    const { round } = roadFindStep(de, base({ tries: 1 }), road('a3'), 2000, finish());
    expect(round.tries).toBe(2);
    expect(round.hint).toContain('between the A 5 and the A 9');
    expect(round.pulse).toEqual(['a5', 'a9']);
    expect(round.locked).toBe(false);
  });

  it('reveals the target after the third, keeping the hint', () => {
    const f = finish();
    const { round, flash } = roadFindStep(de, base({ tries: 2, hint: 'h', pulse: ['a5'] }), road('a3'), 2000, f);
    expect(flash).toBe('a3');
    expect(round).toMatchObject({ tries: 3, locked: true, hint: 'h', pulse: [] });
    expect(round.feedback).toEqual({ text: 'That’s the A 3. Here is the A 7. Tap it to continue.', tone: 'no' });
    expect(f).not.toHaveBeenCalled();
    expect(round.current).toBe('a7');
  });
});

describe('roadFindStep: step 1, the target is not drawn', () => {
  const near = (km: number) => ({ kind: 'near' as const, km, at: [10, 20] as [number, number] });

  it('moves to the road step on a near tap, framed at the tap, free of charge', () => {
    const { round, flash } = roadFindStep(de, base({ nudge: 'zoom' }), near(40), 2000, finish());
    expect(flash).toBeNull();
    expect(round).toMatchObject({ findStep: 'road', frameAt: { x: 10, y: 20 }, tries: 0, nudge: null });
    expect(round.feedback?.tone).toBe('ok');
  });

  it('counts a far tap, says how far and repeats the rule', () => {
    const { round, flash } = roadFindStep(de, base(), near(144), 2000, finish());
    expect(flash).toBeNull();
    expect(round).toMatchObject({ tries: 1, findStep: 'near', frameAt: null });
    expect(round.feedback?.tone).toBe('no');
    expect(round.feedback?.text).toContain('140');
    const rule = de.roadNetworkById[de.roadById.a7.network].rules.find((x) => x.id === de.roadById.a7.rules[0])?.text;
    if (rule) expect(round.feedback?.text).toContain(rule);
  });

  it('gives the hint and the road step after the second miss, framed at the band', () => {
    const first = roadFindStep(de, base(), near(150), 2000, finish()).round;
    const { round } = roadFindStep(de, first, near(150), 2100, finish(), { bandAt: { x: 5, y: 6 } });
    expect(round).toMatchObject({ tries: 2, findStep: 'road', frameAt: { x: 5, y: 6 } });
    expect(round.hint).toBeTruthy();
    // The hint carries the rule now: the feedback line only says how far.
    expect(round.feedback?.text).toBe('About 150 km off.');
  });

  it('leaves the frame empty without a band', () => {
    const { round } = roadFindStep(de, base({ tries: 1 }), near(150), 2000, finish());
    expect(round).toMatchObject({ findStep: 'road', frameAt: null });
  });

  it('ignores a near tap once locked', () => {
    const locked = base({ tries: 3, locked: true });
    expect(roadFindStep(de, locked, near(10), 2000, finish())).toEqual({ round: locked, flash: null, next: false });
  });

  it('clears the pulse when the third miss reveals the target', () => {
    const { round } = roadFindStep(de, base({ tries: 2, pulse: ['a5'], findStep: 'road' }), road('a3'), 2000, finish());
    expect(round).toMatchObject({ locked: true, pulse: [] });
  });

  it('rounds distances to ten km, at least ten', () => {
    expect(roundKm(3)).toBe(10);
    expect(roundKm(144)).toBe(140);
  });
});

describe('roadFindStep: the revealed road', () => {
  const locked = base({ tries: 3, locked: true });

  it('continues when the target is tapped, as a miss', () => {
    const f = finish();
    const step = roadFindStep(de, locked, road('a7'), 9000, f);
    expect(step.next).toBe(true);
    expect(f).toHaveBeenCalledWith(expect.anything(), 3);
  });

  it('ignores every other tap', () => {
    const f = finish();
    for (const tap of [road('a5'), { kind: 'none' as const }, { kind: 'zoom' as const }]) {
      const step = roadFindStep(de, locked, tap, 9000, f);
      expect(step).toEqual({ round: locked, flash: null, next: false });
    }
    expect(f).not.toHaveBeenCalled();
  });
});

describe('roadFindStep: no question', () => {
  it('does nothing without a road on screen', () => {
    const r = base({ current: null });
    expect(roadFindStep(de, r, road('a7'), 1, finish()).round).toBe(r);
    expect(roadFindStep(de, base({ current: 'zz' }), road('a7'), 1, finish()).round.current).toBe('zz');
  });
});
