import { describe, expect, it } from 'vitest';
import type { Cue, MetaCategory } from '../../../types/geo';
import { pickMetaChoices } from '../../practice/distractors';
import { lcg } from '../../../utils/__tests__/rng';
import { compareItem, metaCategories, metaIn, nameCategories, pool } from '../items';
import { learnSelection } from '../mapState';
import { choicesFor } from '../practice';
import { fr, settingsOf } from './fixtures';

const photo = { file: 'A.jpg', author: 'Ann', licence: 'CC BY 4.0', licenceUrl: 'https://example.org' };
const item = (id: string, category: MetaCategory, core: string[], also: string[] = [], over: Partial<Cue> = {}): Cue =>
  ({ id, category, name: id, look: '', alt: '', core, also, confidence: 'H', photos: [photo], ...over }) as Cue;

// Four bollards (enough for "name"), two poles (not enough), one M sign.
const cues = [
  item('b1', 'bollards', ['29']),
  item('b2', 'bollards', ['56'], ['29']),
  item('b3', 'bollards', ['22']),
  item('b4', 'bollards', ['35']),
  item('b5', 'bollards', ['44'], [], { confidence: 'M' }),
  item('p1', 'poles', ['29']),
  item('p2', 'poles', ['56']),
  item('s1', 'signs', ['22'], [], { confidence: 'M' }),
];
const ix = { ...fr, cues, cueById: Object.fromEntries(cues.map((c) => [c.id, c])) };
const placed = new Set(ix.departments.map((d) => d.code));

describe('country meta: items', () => {
  it('lists categories and the ones that can be named', () => {
    expect(metaCategories(ix)).toEqual(['bollards', 'poles', 'signs']);
    expect(nameCategories(ix)).toEqual(['bollards']);
    expect(metaIn(ix, '29').map((x) => [x.cue.id, x.role])).toEqual([['b1', 'core'], ['p1', 'core'], ['b2', 'also']]);
  });

  it('pools: Learn all; Practice drilled, by category, and nameable for "name"', () => {
    const p = (patch: object) => pool(ix, settingsOf({ set: 'meta', ...patch }), placed);
    expect(p({ mode: 'learn' })).toHaveLength(8);
    expect(p({ mode: 'practice', kind: 'find' })).toEqual(['b1', 'b2', 'b3', 'b4', 'p1', 'p2']);
    expect(p({ mode: 'practice', kind: 'find', cat: 'poles' })).toEqual(['p1', 'p2']);
    expect(p({ mode: 'practice', kind: 'name' })).toEqual(['b1', 'b2', 'b3', 'b4']);
    expect(p({ mode: 'practice', kind: 'name', cat: 'poles' })).toEqual([]);
  });

  it('compares a wrong tap: core first, then also, else nothing', () => {
    expect(compareItem(ix, '29', 'bollards')?.id).toBe('b1');
    expect(compareItem(ix, '29', 'poles')?.id).toBe('p1');
    const alsoOnly = { ...ix, cues: [item('x', 'bollards', ['56'], ['29'])] };
    expect(compareItem(alsoOnly as typeof ix, '29', 'bollards')?.id).toBe('x');
    expect(compareItem(ix, '35', 'poles')).toBeNull();
    // A Learn-only item with a Street View spot and no photo is passed over.
    const bare = item('y', 'bollards', ['29'], [], { confidence: 'M', photos: [] });
    const withBare = { ...ix, cues: [bare, ...alsoOnly.cues] };
    expect(compareItem(withBare as typeof ix, '29', 'bollards')?.id).toBe('x');
  });

  it('selects the first item of the chosen category in Learn', () => {
    expect(learnSelection(ix, settingsOf({ set: 'meta', cat: 'poles' }), null)).toBe('p1');
    expect(learnSelection(ix, settingsOf({ set: 'meta' }), null)).toBe('b1');
  });

  it('offers same-category photo choices', () => {
    const c = choicesFor(ix, settingsOf({ set: 'meta', kind: 'name' }), 'b1', [], placed, lcg(3), '29');
    expect(c).toContain('b1');
    expect(c.every((id) => id.startsWith('b'))).toBe(true);
  });
});

describe('pickMetaChoices', () => {
  it('keeps the answer, one category, and drops items listing the focus', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const c = pickMetaChoices('b1', '29', cues, lcg(seed));
      expect(c).toContain('b1');
      expect(c.length).toBeLessThanOrEqual(4);
      expect(c).not.toContain('b2'); // lists 29 in `also`
      expect(c).not.toContain('p1');
      expect(new Set(c).size).toBe(c.length);
    }
    expect(pickMetaChoices('b1', '29', cues, lcg(1))).toHaveLength(4);
  });
});
