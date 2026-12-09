import { describe, expect, it } from 'vitest';
import { cloneRound, newPracticeRound, revealed } from '../round';
import { retryStages } from './fixtures';

const rng = () => 0.42;

describe('newPracticeRound', () => {
  it('starts with every item queued, nothing asked or answered', () => {
    const r = newPracticeRound(7, ['a', 'b', 'c'], rng);
    expect(r.id).toBe(7);
    expect([...r.queue].sort()).toEqual(['a', 'b', 'c']);
    expect(r).toMatchObject({
      items: ['a', 'b', 'c'],
      current: null,
      last: null,
      tries: 0,
      locked: false,
      waiting: false,
      wrong: [],
      feedback: null,
      seq: 0,
      score: 0,
      guess: null,
      pending: null,
    });
    expect(r.first).toEqual({});
    expect(r.shown).toEqual({});
  });
});

describe('cloneRound', () => {
  it('copies what recordOutcome and the practice flow change, sharing nothing mutable', () => {
    const r = { ...newPracticeRound(1, ['a', 'b'], rng), wrong: ['x'] };
    const c = cloneRound(r);
    c.queue.pop();
    c.first.a = 0;
    c.shown.a = 1;
    c.repeats.a = 1;
    c.wrong.push('y');
    expect(r.queue).toHaveLength(2);
    expect(r.first).toEqual({});
    expect(r.shown).toEqual({});
    expect(r.repeats).toEqual({});
    expect(r.wrong).toEqual(['x']);
    expect(c.items).toBe(r.items); // never changed after creation
  });
});

describe('revealed', () => {
  const x = retryStages('a', ['b', 'c', 'd', 'e']);

  it('hides what has not been answered', () => {
    expect(revealed(x.asked, 'a')).toBe(false);
    expect(revealed(x.asked, 'b')).toBe(false);
  });

  it('shows the answer just given until the round moves on, queued for a retry or not', () => {
    // A tap on the map clears `current`; a choice or distance guess keeps it and sets `waiting`.
    expect(x.missedTap.queue).toContain('a');
    expect(revealed(x.missedTap, 'a')).toBe(true);
    expect(x.missedWait.queue).toContain('a');
    expect(revealed(x.missedWait, 'a')).toBe(true);
    expect(revealed(x.rightFirst, 'a')).toBe(true);
  });

  it('hides a missed item that is queued for a retry, and while the retry is asked', () => {
    expect(x.movedOn.queue).toContain('a');
    expect(revealed(x.movedOn, 'a')).toBe(false);
    expect(x.retry.shown.a).toBe(3);
    expect(revealed(x.retry, 'a')).toBe(false);
  });

  it('shows the latest outcome once the item is finished for the round', () => {
    expect(revealed(x.rightWait, 'a')).toBe(true);
    expect(revealed(x.finished, 'a')).toBe(true);
    expect(x.outOfRepeats.shown.a).toBe(3);
    expect(revealed(x.outOfRepeats, 'a')).toBe(true);
  });

  it('keeps showing everything answered at the end of the round, even with a stale waiting', () => {
    const end = { ...x.finished, current: null, waiting: true, queue: [] };
    expect(revealed(end, 'a')).toBe(true);
  });
});
