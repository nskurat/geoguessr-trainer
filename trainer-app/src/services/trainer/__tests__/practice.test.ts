import { describe, expect, it } from 'vitest';
import { choicesFor, needsNextButton, rightChoice } from '../practice';
import { cloneRound, newPracticeRound } from '../round';
import { fr, settingsOf } from './fixtures';

const placed = new Set(fr.departments.map((d) => d.code));
const rng = () => 0.42;

describe('practice helpers', () => {
  it('answers zone questions with the zone choice', () => {
    expect(rightChoice(fr, settingsOf({ set: 'tel', kind: 'name' }), '29')).toBe('z' + fr.zoneOfDepartment['29']);
    expect(rightChoice(fr, settingsOf({ set: 'dep', kind: 'name' }), '29')).toBe('29');
  });

  it('offers every zone when there are few, four options with the answer otherwise', () => {
    expect(choicesFor(fr, settingsOf({ set: 'tel', kind: 'name' }), '29', [], placed, rng)).toHaveLength(fr.phoneZones.length);
    const c = choicesFor(fr, settingsOf({ set: 'dep', kind: 'name' }), '29', ['29', '56'], placed, rng);
    expect(c).toContain('29');
    expect(new Set(c).size).toBe(c.length);
  });

  it('needs Next after distance answers and second misses, not after right answers', () => {
    const r = { ...newPracticeRound(1, ['c1'], rng), waiting: true };
    expect(needsNextButton(settingsOf({ set: 'city', kind: 'find' }), r)).toBe(true);
    expect(needsNextButton(settingsOf({ set: 'dep', kind: 'name' }), r)).toBe(false);
    expect(needsNextButton(settingsOf({ set: 'dep', kind: 'name' }), { ...r, tries: 2 })).toBe(true);
    expect(needsNextButton(settingsOf({ set: 'tel', kind: 'find' }), r)).toBe(true);
    expect(needsNextButton(settingsOf({ set: 'city', kind: 'find' }), { ...r, waiting: false })).toBe(false);
  });

  it('clones rounds deeply enough to change them', () => {
    const r = newPracticeRound(1, ['a', 'b'], rng);
    const c = cloneRound(r);
    c.queue.pop();
    c.shown.a = 1;
    c.wrong.push('x');
    expect(r.queue).toHaveLength(2);
    expect(r.shown).toEqual({});
    expect(r.wrong).toEqual([]);
  });
});
