import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { COUNTRIES, type CountryEntry } from '../../data/countries';
import { peru } from '../../data/peru';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { CountryPlate, GuideLink } from '../CountryPlate';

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

describe('GuideLink', () => {
  beforeEach(() => setLanguage('en'));

  it('links the country’s guide in a new tab and says so to screen readers', () => {
    render(<GuideLink country="peru" countries={[entry()]} />);
    const link = screen.getByRole('link', { name: 'Plonkit guide (opens in a new tab)' });
    expect(link.getAttribute('href')).toBe('https://www.plonkit.net/peru');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toContain('noopener');
  });

  it('names the guide in the active language, keeping the brand as is', async () => {
    await setLanguage('be');
    render(<GuideLink country="peru" countries={[entry()]} />);
    expect(screen.getByRole('link', { name: 'Даведнік Plonkit (адкрываецца ў новай укладцы)' })).toBeTruthy();
  });

  it('draws nothing for a country without a guide', () => {
    const { container } = render(<GuideLink country="peru" countries={[entry({ guide: undefined })]} />);
    expect(container.firstChild).toBeNull();
  });

  it('every registry guide is an https page', () => {
    for (const c of COUNTRIES) if (c.guide) expect(c.guide.url, c.id).toMatch(/^https:\/\/[^/]+\/\S+$/);
  });
});
