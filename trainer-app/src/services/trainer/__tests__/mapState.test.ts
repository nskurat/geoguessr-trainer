import { describe, expect, it } from 'vitest';
import { learnSelection } from '../mapState';
import { fr, pl, settingsOf } from './fixtures';

describe('learnSelection', () => {
  it('defaults to the filtered river or the first pattern in learn mode', () => {
    expect(learnSelection(fr, settingsOf({ set: 'riv', river: 'r1' }), null)).toBe('r1');
    expect(learnSelection(pl, settingsOf({ set: 'nom' }), null)).toBe(pl.namePatterns[0].id);
    expect(learnSelection(fr, settingsOf({ set: 'dep' }), null)).toBeNull();
    expect(learnSelection(fr, settingsOf({ set: 'riv', river: 'r1' }), 'r2')).toBe('r2');
    expect(learnSelection(fr, settingsOf({ set: 'riv', river: 'r1', mode: 'practice' }), null)).toBeNull();
  });
});

describe('learnSelection for roads', () => {
  it('shows the road of the Road picker in Learn', () => {
    expect(learnSelection(fr, settingsOf({ set: 'road', road: 'a7' }), null)).toBe('a7');
    expect(learnSelection(fr, settingsOf({ set: 'road', road: 'all' }), null)).toBeNull();
    expect(learnSelection(fr, settingsOf({ set: 'road', road: 'a7' }), 'a5')).toBe('a5');
    expect(learnSelection(fr, settingsOf({ set: 'road', road: 'a7', mode: 'practice' }), null)).toBeNull();
  });
});

describe('learnSelection keeps a pick', () => {
  it('returns what was picked in any mode and set', () => {
    expect(learnSelection(fr, settingsOf({ set: 'dep' }), '29')).toBe('29');
    expect(learnSelection(pl, settingsOf({ set: 'nom' }), pl.departments[0].code)).toBe(pl.departments[0].code);
    expect(learnSelection(fr, settingsOf({ set: 'riv', river: 'all' }), null)).toBeNull();
  });
});
