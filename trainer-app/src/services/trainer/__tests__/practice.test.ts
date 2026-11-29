import { describe, expect, it } from 'vitest';
import { choicesFor, isRightChoice, needsNextButton, rightChoice } from '../practice';
import { newPracticeRound } from '../round';
import { de, fr, settingsOf } from './fixtures';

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
});

describe('road questions', () => {
  const name = settingsOf({ set: 'road', kind: 'name', mode: 'practice' });
  const find = settingsOf({ set: 'road', kind: 'find', mode: 'practice' });

  it('offers four or five numbers, the road\'s own among them, none sharing its stretch', () => {
    const a7 = de.roadById.a7;
    const shared = de.roads.filter((r) => a7.altRefs?.some((a) => a.kind === 'concurrent' && a.ref === r.ref)).map((r) => r.id);
    expect(shared.length).toBeGreaterThan(0);
    for (const r of [() => 0, () => 0.99]) {
      const c = choicesFor(de, name, 'a7', ['a7'], new Set(), r);
      expect(c.length).toBeGreaterThanOrEqual(4);
      expect(c.length).toBeLessThanOrEqual(5);
      expect(c).toContain('a7');
      expect(new Set(c).size).toBe(c.length);
      expect(c.some((id) => shared.includes(id))).toBe(false);
    }
  });

  it('counts the road itself, and any of its numbers, as right', () => {
    expect(rightChoice(de, name, 'a7')).toBe('a7');
    expect(isRightChoice(de, name, 'a7', 'a7')).toBe(true);
    expect(isRightChoice(de, name, 'a7', 'a5')).toBe(false);
    // The A 7 is also signed as the A 44 on a shared stretch: naming it so is right.
    expect(isRightChoice(de, name, 'a7', 'a44')).toBe(true);
    expect(isRightChoice(de, settingsOf({ set: 'dep', kind: 'name' }), 'a7', 'a44')).toBe(false);
  });

  it('shows Next for a revealed find target, which can also be tapped', () => {
    const r = { ...newPracticeRound(1, ['a7'], rng), current: 'a7', locked: true };
    expect(needsNextButton(find, r)).toBe(true);
    expect(needsNextButton(find, { ...r, locked: false })).toBe(false);
    expect(needsNextButton(find, { ...r, current: null })).toBe(false);
    expect(needsNextButton(settingsOf({ set: 'dep', kind: 'find' }), r)).toBe(false);
  });
});
