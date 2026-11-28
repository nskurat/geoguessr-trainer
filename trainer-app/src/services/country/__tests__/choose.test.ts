import { describe, expect, it } from 'vitest';
import { chooseCountry } from '../choose';

const known = ['france', 'peru'];

describe('chooseCountry', () => {
  it('prefers the URL, then the saved choice, then the fallback', () => {
    expect(chooseCountry({ url: 'peru', saved: 'france' }, known, 'france')).toBe('peru');
    expect(chooseCountry({ url: null, saved: 'peru' }, known, 'france')).toBe('peru');
    expect(chooseCountry({}, known, 'france')).toBe('france');
  });

  it('skips unknown ids', () => {
    expect(chooseCountry({ url: 'atlantis', saved: 'peru' }, known, 'france')).toBe('peru');
    expect(chooseCountry({ url: 'atlantis', saved: 'mu' }, known, 'france')).toBe('france');
    expect(chooseCountry({ url: '', saved: '' }, known, 'france')).toBe('france');
  });
});
