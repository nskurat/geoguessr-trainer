import { describe, expect, it } from 'vitest';
import { cloneRound, medianSeconds, newPracticeRound } from '../round';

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
      decoys: [],
      hint: null,
      pulse: [],
      nudge: null,
      times: [],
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
    c.decoys.push('d');
    c.pulse.push('p');
    c.times.push(1200);
    expect(r.decoys).toEqual([]);
    expect(r.pulse).toEqual([]);
    expect(r.times).toEqual([]);
    expect(r.queue).toHaveLength(2);
    expect(r.first).toEqual({});
    expect(r.shown).toEqual({});
    expect(r.repeats).toEqual({});
    expect(r.wrong).toEqual(['x']);
    expect(c.items).toBe(r.items); // never changed after creation
  });
});

describe('medianSeconds', () => {
  it('is the middle time in whole seconds', () => {
    expect(medianSeconds([9000, 3000, 4000])).toBe(4);
    expect(medianSeconds([3000, 5000])).toBe(4);
    expect(medianSeconds([4400])).toBe(4);
  });

  it('is at least one second, and zero without times', () => {
    expect(medianSeconds([200, 300])).toBe(1);
    expect(medianSeconds([])).toBe(0);
  });

  it('leaves the times as they were', () => {
    const times = [9000, 3000];
    medianSeconds(times);
    expect(times).toEqual([9000, 3000]);
  });
});
