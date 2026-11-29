import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { france } from '../../data/france';
import { peru } from '../../data/peru';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import type { Country } from '../../types/geo';
import { LocatorMap } from '../LocatorMap';

describe('LocatorMap', () => {
  beforeEach(() => setLanguage('en'));

  it('is an image named after the country and its area, from the country’s own locator', () => {
    render(<LocatorMap ix={indexCountry(peru, 'en')} />);
    const map = screen.getByRole('img', { name: 'Peru on the map of South America' });
    expect(map.getAttribute('viewBox')).toBe(peru.locator!.viewBox);
    const [neighbours, country] = [...map.querySelectorAll('path')];
    expect(neighbours.getAttribute('d')).toBe(peru.locator!.neighbours);
    expect(country.getAttribute('d')).toBe(peru.locator!.country);
    expect(country.getAttribute('class')).toBe('lo-me');
  });

  it('is named in the active language and follows a country switch', async () => {
    await setLanguage('be');
    const view = render(<LocatorMap ix={indexCountry(france, 'be')} />);
    expect(screen.getByRole('img', { name: 'Францыя на карце: Еўропа' })).toBeTruthy();
    view.rerender(<LocatorMap ix={indexCountry(peru, 'be')} />);
    expect(screen.getByRole('img', { name: 'Перу на карце: Паўднёвая Амерыка' })).toBeTruthy();
  });

  it('holds its space, hidden from assistive technology, while the country loads', () => {
    const { container } = render(<LocatorMap ix={null} />);
    expect(screen.queryByRole('img')).toBeNull();
    expect(container.querySelector('.locator')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('draws nothing for a country without a locator', () => {
    const bare: Country = { ...france, locator: undefined };
    const { container } = render(<LocatorMap ix={indexCountry(bare, 'en')} />);
    expect(container.firstChild).toBeNull();
  });
});
