import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { COUNTRIES, TRAINER_COUNTRIES } from '../../data/countries';
import type { PreferenceStorage } from '../../services/storage/preferences';
import { LanguageProvider } from '../../state/LanguageContext';
import { CountryPicker } from '../Prefs';

const prefs: PreferenceStorage = { read: () => null, write: () => {} };

describe('CountryPicker', () => {
  it('lists the world page in its own group first, then the countries A–Z', async () => {
    const { container } = render(
      <LanguageProvider initial="en" preferences={prefs}>
        <CountryPicker current="world" />
      </LanguageProvider>,
    );
    await screen.findByRole('combobox');
    const groups = [...container.querySelectorAll('optgroup')];
    expect(groups).toHaveLength(2);
    expect([...groups[0].querySelectorAll('option')].map((o) => o.value)).toEqual(['world']);
    const names = [...groups[1].querySelectorAll('option')].map((o) => o.textContent!);
    expect(names).toEqual(TRAINER_COUNTRIES.map((c) => c.name.en).sort((a, b) => a.localeCompare(b, 'en')));
    expect(container.querySelectorAll('option')).toHaveLength(COUNTRIES.length);
    expect(container.querySelector<HTMLSelectElement>('#country')!.value).toBe('world');
  });
});
