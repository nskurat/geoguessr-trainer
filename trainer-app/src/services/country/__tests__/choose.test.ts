import { describe, expect, it } from 'vitest';
import { byName, chooseCountry, countryHref, homeHref } from '../choose';

const known = ['france', 'peru'];

describe('chooseCountry', () => {
  it('returns a known id', () => {
    expect(chooseCountry('peru', known)).toBe('peru');
  });

  it('returns null for nothing or an unknown id', () => {
    expect(chooseCountry(null, known)).toBeNull();
    expect(chooseCountry(undefined, known)).toBeNull();
    expect(chooseCountry('', known)).toBeNull();
    expect(chooseCountry('atlantis', known)).toBeNull();
  });
});

describe('countryHref', () => {
  it('sets the country and keeps the rest of the query', () => {
    expect(countryHref('', 'peru')).toBe('?country=peru');
    expect(countryHref('?lang=en', 'peru')).toBe('?lang=en&country=peru');
    expect(countryHref('?country=france&lang=ru', 'peru')).toBe('?country=peru&lang=ru');
  });
});

describe('homeHref', () => {
  it('drops the country and keeps the rest of the query', () => {
    expect(homeHref('?country=peru&lang=en')).toBe('?lang=en');
    expect(homeHref('?country=peru')).toBe('.');
    expect(homeHref('')).toBe('.');
  });
});

describe('byName', () => {
  const list = [
    { id: 'pe', name: { en: 'Peru', be: 'Перу' } },
    { id: 'au', name: { en: 'Australia', be: 'Аўстралія' } },
    { id: 'in', name: { en: 'India', be: 'Індыя' } },
  ];

  it('sorts by the name in the given language and leaves the list as it was', () => {
    expect(byName(list, 'en').map((c) => c.id)).toEqual(['au', 'in', 'pe']);
    expect(byName(list, 'be').map((c) => c.id)).toEqual(['au', 'in', 'pe']);
    expect(list.map((c) => c.id)).toEqual(['pe', 'au', 'in']);
  });

  it('follows the language’s alphabet', () => {
    const cy = [
      { id: 'b', name: { be: 'Бразілія' } },
      { id: 'a', name: { be: 'Аргенціна' } },
      { id: 'i', name: { be: 'Індыя' } },
      { id: 'u', name: { be: 'Ўзбекістан' } },
    ];
    expect(byName(cy, 'be').map((c) => c.id)).toEqual(['a', 'b', 'i', 'u']);
  });
});
