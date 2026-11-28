import { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { relocalizeTrainer, startTrainer } from './app/trainer';
import { CountryPicker, LanguagePicker } from './components/Prefs';
import { COUNTRIES, DEFAULT_COUNTRY } from './data/countries';
import { localizeStatic, t } from './i18n';
import { chooseCountry } from './services/country/choose';
import { indexCountry } from './services/country/countryIndex';
import { negotiateLanguage } from './services/i18n/negotiate';
import { LANG_KEY, LAST_COUNTRY_KEY, localPreferences } from './services/storage/preferences';
import { LocalTrainerStorage } from './services/storage/trainerStorage';
import { LanguageProvider, useLanguage } from './state/LanguageContext';
import { useCountry } from './state/useCountry';
import { LANGS, type Lang } from './types/i18n';

const preferences = localPreferences();
const params = new URLSearchParams(location.search);

/**
 * The site is for a Belarusian GeoGuessr community, so Belarusian is the default whatever the
 * browser's language; English is one click away in the picker and remembered once chosen.
 */
const DEFAULT_LANG: Lang = 'be';

/** The country in the URL (?country=peru), else the last one picked, else the default. */
const countryId = chooseCountry(
  { url: params.get('country'), saved: preferences.read(LAST_COUNTRY_KEY) },
  COUNTRIES.map((c) => c.id),
  DEFAULT_COUNTRY,
);
preferences.write(LAST_COUNTRY_KEY, countryId);

/** The language in the URL (?lang=en), else the one picked before, else Belarusian. */
const initialLang = negotiateLanguage({ url: params.get('lang'), saved: preferences.read(LANG_KEY) }, LANGS, DEFAULT_LANG);

/** Stage 2 of the React port: React owns the language, the country and the pickers; trainer.ts the rest. */
function LegacyBridge() {
  const { lang } = useLanguage();
  const { country, error } = useCountry(countryId);
  const started = useRef(false);

  useEffect(() => {
    localizeStatic();
    if (started.current && country) relocalizeTrainer(indexCountry(country, lang));
  }, [lang, country]);

  useEffect(() => {
    if (!country || started.current) return;
    started.current = true;
    startTrainer(indexCountry(country, lang), new LocalTrainerStorage(country.id));
  }, [country, lang]);

  useEffect(() => {
    if (!error) return;
    const msg = document.querySelector('#msg');
    if (msg) msg.textContent = t('app.startFailed');
    console.error(error);
  }, [error]);

  return (
    <>
      <CountryPicker current={countryId} />
      <LanguagePicker />
    </>
  );
}

createRoot(document.querySelector('.prefs')!).render(
  <LanguageProvider initial={initialLang} preferences={preferences}>
    <LegacyBridge />
  </LanguageProvider>,
);
