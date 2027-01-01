import { describe, expect, it } from 'vitest';
import { bangladesh } from '../../../data/bangladesh';
import { indexCountry } from '../../country/countryIndex';
import { validateCountry } from '../../country/schema';
import { pickSignChoices, signLikeness } from '../../practice/distractors';
import { departmentLabel } from '../mapLabels';
import { kindLabel, nameWithSign, pool, progressKeyOf, signQuiz } from '../items';
import { choicesFor } from '../practice';
import { fr, settingsOf, stateOf } from './fixtures';
import type { Country } from '../../../types/geo';

const bd = indexCountry(bangladesh, 'en');
const placed = new Set(bd.departments.map((d) => d.code));
const codeOf = (name: string) => bd.departments.find((d) => d.name === name)!.code;
const names = Object.fromEntries(bd.departments.map((d) => [d.code, d.signName!]));
const quiz = (kind: 'find' | 'name') => settingsOf({ set: 'dep', mode: 'practice', kind, exact: true });
/** A repeatable rng. */
const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

describe('sign names', () => {
  it('is offered only where departments have sign names', () => {
    expect(signQuiz(bd, quiz('find'))).toBe(true);
    expect(signQuiz(bd, { ...quiz('find'), mode: 'learn' })).toBe(false);
    expect(signQuiz(bd, { ...quiz('find'), set: 'city' })).toBe(false);
    expect(signQuiz(fr, quiz('find'))).toBe(false);
    expect(kindLabel('dep', 'find', true)).toBe(kindLabel('scr', 'find'));
  });

  it('asks the districts of the Area and keeps its own progress', () => {
    expect(pool(bd, quiz('find'), placed)).toHaveLength(64);
    expect(pool(bd, { ...quiz('find'), scope: 'bd-sylhet' }, placed)).toHaveLength(4);
    expect(progressKeyOf(bd, 'dep', '30', true)).toBe('dep|w:30');
    expect(progressKeyOf(bd, 'dep', '30')).toBe('dep|30');
    expect(nameWithSign(bd, '30')).toBe('Kushtia · কুষ্টিয়া');
  });

  it('counts a letter with its vowel sign as one', () => {
    expect(signLikeness('শেরপুর', 'মেহেরপুর')).toBe(2.5);
    expect(signLikeness('ঢাকা', 'ঢাকা')).toBe(2);
  });

  it('offers look-alikes: the answer and three others, never twice the same', () => {
    for (const u of Object.keys(names)) {
      const got = pickSignChoices(u, names, seeded(7));
      expect(got).toContain(u);
      expect(new Set(got).size).toBe(4);
    }
    const pur = (u: string) => names[u].endsWith('পুর');
    expect(pickSignChoices(codeOf('Sherpur'), names, seeded(3)).every(pur)).toBe(true);
    // A short name is not given away by three long ones.
    expect(pickSignChoices(codeOf('Bhola'), names, seeded(3)).every((u) => names[u].match(/\P{M}/gu)!.length <= 4)).toBe(true);
    // A clear twin is always among the options.
    for (let i = 1; i < 20; i++) expect(pickSignChoices(codeOf('Noakhali'), names, seeded(i * 97))).toContain(codeOf('Patuakhali'));
  });

  it('draws wrong answers from the whole country, whatever the Area', () => {
    const s = { ...quiz('name'), scope: 'bd-sylhet' };
    const seen = new Set<string>();
    for (let i = 1; i < 30; i++) choicesFor(bd, s, codeOf('Habiganj'), [], placed, seeded(i * 31)).forEach((u) => seen.add(bd.departmentByCode[u].region!));
    expect(seen.size).toBeGreaterThan(1);
  });

  it('labels the Learn map as on signs when asked, and never where there are none', () => {
    const learn = { set: 'dep', mode: 'learn', labels: 'sign' } as const;
    expect(departmentLabel(stateOf(bd, { settings: learn }), '30')).toBe('কুষ্টিয়া');
    expect(departmentLabel(stateOf(bd, { settings: { ...learn, labels: 'auto' } }), '30')).toBe('Kushtia');
    expect(departmentLabel(stateOf(fr, { settings: learn }), '29')).toBe('29');
  });

  it('validates: all or none, NFC, distinct', () => {
    const errorsWith = (patch: (c: Country) => void) => {
      const c = { ...bangladesh, departments: bangladesh.departments.map((d) => ({ ...d })) };
      patch(c);
      return validateCountry(c).errors.join('\n');
    };
    expect(errorsWith(() => {})).toBe('');
    expect(errorsWith((c) => delete c.departments[0].signName)).toMatch(/signName must be set/);
    expect(errorsWith((c) => (c.departments[1].signName = c.departments[0].signName))).toMatch(/the same signName/);
    expect(errorsWith((c) => (c.departments[2].signName = 'বগু\u09dcা'))).toMatch(/NFC/);
    expect(errorsWith((c) => delete c.signLang)).toMatch(/copy\.en\.signs must be set/);
  });
});
