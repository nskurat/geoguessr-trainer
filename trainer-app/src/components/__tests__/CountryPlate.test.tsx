import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import type { CountryEntry } from '../../data/countries';
import { peru } from '../../data/peru';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { CountryPlate } from '../CountryPlate';

const entry = (over: Partial<CountryEntry> = {}): CountryEntry => ({
  id: 'peru',
  name: { en: 'Peru', be: 'Перу', ru: 'Перу' },
  flag: '/flag.svg',
  guide: { name: 'Plonkit', url: 'https://www.plonkit.net/peru' },
  load: () => Promise.resolve(peru),
  ...over,
});

describe('CountryPlate', () => {
  beforeEach(() => setLanguage('en'));

  it('pins the decorative flag to the locator map', () => {
    const { container } = render(<CountryPlate country="peru" ix={indexCountry(peru, 'en')} countries={[entry()]} />);
    const plate = container.querySelector('.plate')!;
    expect(plate.querySelector('#locator')?.getAttribute('role')).toBe('img');
    const flag = plate.querySelector('img.country-flag')!;
    expect(flag.getAttribute('src')).toBe('/flag.svg');
    expect(flag.getAttribute('alt')).toBe('');
    expect(flag.getAttribute('aria-hidden')).toBe('true');
  });

  it('shows the flag while the country loads, beside the empty locator frame', () => {
    const { container } = render(<CountryPlate country="peru" ix={null} countries={[entry()]} />);
    expect(container.querySelector('.plate .locator')?.getAttribute('aria-hidden')).toBe('true');
    expect(container.querySelector('.plate .country-flag')).toBeTruthy();
  });
});
