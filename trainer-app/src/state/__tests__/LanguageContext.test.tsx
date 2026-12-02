import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { CountryPicker, LanguagePicker } from '../../components/Prefs';
import { COUNTRIES } from '../../data/countries';
import { setLanguage, t } from '../../i18n';
import { LANG_KEY, type PreferenceStorage } from '../../services/storage/preferences';
import { LanguageProvider, useLanguage } from '../LanguageContext';

function prefs(): PreferenceStorage & { data: Record<string, string> } {
  const data: Record<string, string> = {};
  return { data, read: (k) => data[k] ?? null, write: (k, v) => void (data[k] = v) };
}

function Probe() {
  const { lang } = useLanguage();
  return <p data-testid="probe">{`${lang}:${t('bar.country')}`}</p>;
}

describe('LanguageProvider', () => {
  afterEach(async () => {
    await setLanguage('en');
    history.replaceState(null, '', '/');
  });

  it('renders children once the first catalogue has loaded', async () => {
    render(
      <LanguageProvider initial="be" preferences={prefs()}>
        <Probe />
      </LanguageProvider>,
    );
    expect(await screen.findByTestId('probe')).toBeTruthy();
    expect(screen.getByTestId('probe').textContent).toBe('be:Краіна');
    expect(document.documentElement.lang).toBe('be');
  });

  it('switches live from the picker, remembers the choice and puts it in the URL', async () => {
    const p = prefs();
    render(
      <LanguageProvider initial="be" preferences={p}>
        <LanguagePicker />
        <Probe />
      </LanguageProvider>,
    );
    const select = (await screen.findByRole('combobox')) as HTMLSelectElement;
    expect(select.value).toBe('be');
    await act(async () => {
      fireEvent.change(select, { target: { value: 'en' } });
    });
    expect(screen.getByTestId('probe').textContent).toBe('en:Country');
    expect(p.data[LANG_KEY]).toBe('en');
    expect(new URL(location.href).searchParams.get('lang')).toBe('en');
    // Each language is listed by its own name.
    expect([...select.options].map((o) => o.textContent)).toEqual(['English', 'Беларуская', 'Русский']);
  });

  it('lists countries in the active language', async () => {
    render(
      <LanguageProvider initial="be" preferences={prefs()}>
        <CountryPicker current="peru" />
      </LanguageProvider>,
    );
    const select = (await screen.findByRole('combobox')) as HTMLSelectElement;
    expect(select.value).toBe('peru');
    expect(select.selectedOptions[0].textContent).toBe('Перу');
    const flag = document.querySelector<HTMLImageElement>('.country-flag');
    expect(flag?.getAttribute('src')).toBe(COUNTRIES.find((c) => c.id === 'peru')?.flag);
    expect(flag?.getAttribute('alt')).toBe('');
    expect(flag?.getAttribute('aria-hidden')).toBe('true');
  });
});
