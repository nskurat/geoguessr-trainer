import { describe, expect, it } from 'vitest';
import { changedLines, compareLearn, namedChanges } from '../../../../../scripts/lib/learnChanges';

describe('namedChanges', () => {
  it('reads the line of a description, with backticks and CRLF', () => {
    expect(namedChanges('Why\r\n\r\nLearn changes: `france/nom`, india/vis\r\nMore').sets).toEqual(['france/nom', 'india/vis']);
  });

  it('names nothing without the line, or when it is only mentioned', () => {
    expect(namedChanges('').sets).toEqual([]);
    expect(namedChanges('Add a line such as `Learn changes: france/nom`.').sets).toEqual([]);
  });

  it('reports an entry of another shape', () => {
    const r = namedChanges('Learn changes: france, france/*');
    expect(r.sets).toEqual([]);
    expect(r.problems).toHaveLength(2);
  });
});

describe('compareLearn', () => {
  const before = { 'france/en/nom': { prompt: 'Name endings' }, 'france/en/dep': { prompt: 'D' }, 'india/en/nom': { prompt: 'E' } };
  const after = { ...before, 'france/en/nom': { prompt: 'Name parts' } };

  it('fails on a difference nobody named, and accepts a named one', () => {
    expect(compareLearn(before, after, []).problems).toHaveLength(1);
    expect(compareLearn(before, after, ['france/nom'])).toEqual({ problems: [], intended: ['france/en/nom'] });
  });

  it('a name covers only its own country and set', () => {
    const both = { ...after, 'france/en/dep': { prompt: 'X' }, 'india/en/nom': { prompt: 'Y' } };
    const { problems } = compareLearn(before, both, ['france/nom']);
    expect(problems.map((p) => p.split(':')[0])).toEqual(['france/en/dep', 'india/en/nom']);
  });

  it('fails on a named set that did not change, unless its country was not checked', () => {
    expect(compareLearn(before, before, ['france/nom']).problems).toHaveLength(1);
    expect(compareLearn(before, before, ['germany/nom']).problems).toEqual([]);
    expect(compareLearn({}, after, ['france/nom']).problems).toEqual([]);
  });
});

describe('changedLines', () => {
  it('gives removed lines, then added ones', () => {
    expect(changedLines({ a: 1, b: 2 }, { a: 1, b: 3 })).toEqual(['- "b": 2', '+ "b": 3']);
  });
});
