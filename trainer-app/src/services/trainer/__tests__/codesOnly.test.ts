import { describe, expect, it } from 'vitest';
import { kenya } from '../../../data/kenya';
import { slovakia } from '../../../data/slovakia';
import type { Country } from '../../../types/geo';
import { indexCountry } from '../../country/countryIndex';
import { validateCountry } from '../../country/schema';
import { pickNearCodes } from '../../practice/distractors';
import { alsoCodesOf, areaFilterShown, codeRows, codesOnly, codeWithTown, exactQuiz, pool, scopeCodes, tipText, unitFromHit, zoneOf } from '../items';
import { ALSO_HATCH, ALSO_HATCH_MUTED, departmentStyle } from '../mapStyle';
import { choicesFor, rightChoice } from '../practice';
import { newPracticeRound } from '../round';
import { fr, settingsOf } from './fixtures';

const ke = indexCountry(kenya, 'en');
const placed = new Set(ke.departments.map((d) => d.code));
const by = (name: string) => ke.departments.find((d) => d.name === name)!.code;
const quiz = (kind: 'find' | 'name') => settingsOf({ set: 'tel', mode: 'practice', kind, exact: false });

/** Slovakia's shape: leading zeros, no regions, a unit with codes of two first digits. */
const units = slovakia.departments.map((d) => d.code);
const skCountry: Country = {
  ...slovakia,
  phone: {
    zones: [],
    zoneByDepartement: {},
    borderDepartements: [],
    codes: [
      { code: '02', core: [units[0]] },
      { code: '032', core: [units[1]], also: [units[2]] },
      { code: '042', core: [units[1]] },
      { code: '041', core: units.slice(2) },
    ],
  },
};
const sk = indexCountry(skCountry, 'en');

describe('codes-only set (docs/specs/codes-only.md)', () => {
  it('is always the exact quiz in Practice, never in a country with zones unless chosen', () => {
    expect(codesOnly(ke)).toBe(true);
    expect(codesOnly(fr)).toBe(false);
    expect(exactQuiz(ke, quiz('find'))).toBe(true);
    expect(exactQuiz(fr, quiz('find'))).toBe(false);
  });

  it('asks every code and every county, and lists the codes in Learn', () => {
    expect(pool(ke, quiz('find'), placed)).toHaveLength(57);
    expect(pool(ke, quiz('name'), placed)).toHaveLength(47);
    expect(pool(ke, settingsOf({ set: 'tel', mode: 'learn' }), placed)).toContain('k:001');
  });

  it('follows the Area filter: codes with a main county there, its counties, its taps', () => {
    const region = ke.regions[0];
    const scoped = (kind: 'find' | 'name') => ({ ...quiz(kind), scope: region.key });
    expect(areaFilterShown(ke, 'tel')).toBe(true);
    expect(areaFilterShown(fr, 'tel')).toBe(false);
    expect(scopeCodes(ke, scoped('find'))).toEqual(region.codes);
    const codes = pool(ke, scoped('find'), placed).map((u) => u.slice(2));
    expect(codes.length).toBeGreaterThan(0);
    expect(codes.length).toBeLessThan(57);
    expect(codes.every((c) => ke.departmentsOfCode[c].some((d) => region.codes.includes(d)))).toBe(true);
    expect(codeRows(ke, region.key).flat()).toEqual([...codes].sort());
    expect(pool(ke, scoped('name'), placed).sort()).toEqual(region.codes.map((c) => 'q:' + c).sort());
    const outside = ke.departments.find((d) => d.region !== region.key)!.code;
    expect(unitFromHit(ke, scoped('find'), { department: outside })).toBeNull();
    expect(unitFromHit(ke, scoped('find'), { department: region.codes[0] })).toBe(region.codes[0]);
  });

  it('accepts a county for codes with two first digits', () => {
    const laikipia = by('Laikipia');
    expect(ke.codesOfDepartment[laikipia]).toEqual(['104', '203']);
    expect(zoneOf(ke, 'k:104')).toContain(laikipia);
    expect(zoneOf(ke, 'k:203')).toContain(laikipia);
    expect(tipText(ke, 'tel', laikipia)).toBe('Laikipia → 104, 203');
  });

  it('gives a Slovak kraj codes of two first digits, and its villages-only code as an edge one', () => {
    const real = indexCountry(slovakia, 'en');
    expect(Object.keys(real.departmentsOfCode)).toHaveLength(25);
    expect(real.codesOfDepartment.TC).toEqual(['032', '034', '038', '042', '046']);
    expect(alsoCodesOf(real, 'TC')).toEqual(['033']);
  });

  it('keeps edge counties apart from the right answers', () => {
    const kwale = by('Kwale');
    expect(zoneOf(ke, 'k:801')).not.toContain(kwale);
    expect(alsoCodesOf(ke, kwale)).toEqual(['801']);
  });

  it('never offers a code of the asked county, edge ones included', () => {
    const s = quiz('name');
    const kwale = by('Kwale');
    for (let i = 0; i < 40; i++) {
      const c = choicesFor(ke, s, 'q:' + kwale, [], placed, () => (i % 10) / 10, undefined, i);
      expect(c).toHaveLength(4);
      expect(c).toContain(rightChoice(ke, s, 'q:' + kwale, i));
      expect(c).not.toContain('k:801');
    }
  });

  it('picks wrong options that begin like the answer', () => {
    const codes = ['104', '201', '202', '203', '204', '301'];
    expect(pickNearCodes('201', ['201', '104'], codes, () => 0.4).sort()).toEqual(['201', '202', '203', '204']);
  });

  it('puts codes in rows by the first digit that differs', () => {
    expect(codeRows(ke).map((r) => r[0])).toEqual(['001', '101', '201', '301', '401', '501', '601', '701', '801', '901']);
    expect(codeRows(sk)).toEqual([['02'], ['032'], ['041', '042']]);
    expect(codeWithTown(ke, '201')).toBe('201 · Nakuru');
    expect(codeWithTown(sk, '032')).toBe('032');
  });

  it('colours the picked code in Learn and the answer in Practice, edge counties hatched', () => {
    const learn = { ix: ke, settings: settingsOf({ set: 'tel', mode: 'learn' }), round: null, z: 1 };
    const fill = (selected: string | null, name: string) => departmentStyle({ ...learn, selected }, by(name)).fill;
    expect(fill('k:801', 'Mombasa')).toContain('--hl');
    expect(fill('k:801', 'Kwale')).toBe(ALSO_HATCH);
    expect(fill('k:801', 'Nakuru')).toBe('var(--land)');
    expect(fill(null, 'Nakuru')).toMatch(/^hsl/);
    const round = { ...newPracticeRound(1, ['k:801'], () => 0), current: 'k:801', waiting: true, outcome: 0 as const };
    expect(departmentStyle({ ix: ke, settings: quiz('find'), round, selected: null, z: 1 }, by('Kwale')).fill).toBe(ALSO_HATCH_MUTED);
  });

  it('validates: a Slovak-shaped set passes, broken data does not', () => {
    const errors = (phone: Partial<Country['phone']>) =>
      validateCountry({ ...skCountry, phone: { ...skCountry.phone, ...phone } }).errors.filter((e) => /code/.test(e) && !/copy/.test(e));
    expect(errors({})).toEqual([]);
    expect(errors({ codes: [{ code: '02', core: [units[0]], also: [units[0]] }] }).join()).toMatch(/twice.*has no code/);
    expect(errors({ codes: [...skCountry.phone.codes!, { code: '099', core: ['??'] }] }).join()).toMatch(/unknown department/);
    expect(errors({ localPrefixes: { [units[0]]: ['1'] } }).join()).toMatch(/both codes and zones/);
  });
});
