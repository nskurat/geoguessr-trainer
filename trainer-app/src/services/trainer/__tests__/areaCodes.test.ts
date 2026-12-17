import { describe, expect, it } from 'vitest';
import { brazil } from '../../../data/brazil';
import { france } from '../../../data/france';
import { germany } from '../../../data/germany';
import { vietnam } from '../../../data/vietnam';
import { indexCountry } from '../../country/countryIndex';
import { pickCodeChoices } from '../../practice/distractors';
import { exactQuiz, hasExactCodes, nameOf, pool, zoneOf } from '../items';
import { choicesFor, rightChoice } from '../practice';
import { settingsOf } from './fixtures';

const br = indexCountry(brazil, 'en');
const vn = indexCountry(vietnam, 'en');
const fr = indexCountry(france, 'en');
const placedOf = (ix: typeof br) => new Set(ix.departments.map((d) => d.code));
const exact = (kind: 'find' | 'name') => settingsOf({ set: 'tel', mode: 'practice', kind, exact: true });

describe('exact area codes (docs/specs/area-codes.md)', () => {
  it('indexes each department’s codes as printed on signs', () => {
    expect(br.codesOfDepartment.SC).toEqual(['47', '48', '49']);
    expect(br.departmentsOfCode['47']).toEqual(['SC']);
    expect(vn.codesOfDepartment.HN).toEqual(['024']);
    expect(fr.departmentsOfCode['05 55'].sort()).toEqual(['19', '23', '87']);
    expect(Object.keys(br.departmentsOfCode)).toHaveLength(67);
  });

  it('shares 61 between Distrito Federal and Goiás, and accepts both', () => {
    expect(br.departmentsOfCode['61'].sort()).toEqual(['DF', 'GO']);
    expect(zoneOf(br, 'k:61').sort()).toEqual(['DF', 'GO']);
  });

  it('is offered only where the country has local prefixes, and only in tel practice', () => {
    expect(hasExactCodes(br) && hasExactCodes(vn) && hasExactCodes(fr)).toBe(true);
    expect(hasExactCodes(indexCountry(germany, 'en'))).toBe(false);
    expect(exactQuiz(br, exact('find'))).toBe(true);
    expect(exactQuiz(br, { ...exact('find'), mode: 'learn' })).toBe(false);
    expect(exactQuiz(br, { ...exact('find'), set: 'dep' })).toBe(false);
  });

  it('asks every code, or every department for a code', () => {
    const codes = pool(br, exact('find'), placedOf(br));
    expect(codes).toHaveLength(67);
    expect(codes).toContain('k:47');
    const units = pool(br, exact('name'), placedOf(br));
    expect(units).toHaveLength(27);
    expect(units).toContain('q:SP');
    expect(pool(vn, exact('name'), placedOf(vn))).toHaveLength(63);
  });

  it('names code items by the code and asked departments by name', () => {
    expect(nameOf(br, 'k:47')).toBe('47');
    expect(nameOf(br, 'q:SC')).toBe(nameOf(br, 'SC', 'full'));
  });

  it('answers "which code?" with one of the department’s codes, picked by the sample', () => {
    const s = exact('name');
    expect(rightChoice(br, s, 'q:SP', 0)).toBe('k:11');
    expect(rightChoice(br, s, 'q:SP', 10)).toBe('k:12');
    const choices = choicesFor(br, s, 'q:SC', [], placedOf(br), () => 0.3, undefined, 1);
    expect(choices).toHaveLength(4);
    expect(choices).toContain('k:48');
    // Never another code of the asked state.
    expect(choices.filter((c) => ['k:47', 'k:49'].includes(c))).toEqual([]);
  });
});

describe('pickCodeChoices', () => {
  const codes = [
    { code: '41', zone: '4' },
    { code: '42', zone: '4' },
    { code: '47', zone: '4' },
    { code: '48', zone: '4' },
    { code: '51', zone: '5' },
    { code: '31', zone: '3' },
    { code: '91', zone: '9' },
  ];
  const zones = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  it('takes the answer’s zone first, then the neighbouring zones, never the department’s own codes', () => {
    const out = pickCodeChoices('47', ['47', '48'], codes, zones, () => 0.5);
    expect(out.sort()).toEqual(['41', '42', '47', out.find((c) => c === '51' || c === '31')!].sort());
    expect(out).not.toContain('48');
    expect(out).not.toContain('91');
  });
});
