import { describe, expect, it } from 'vitest';
import { chooseCountry, countryHref, homeHref } from '../choose';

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
