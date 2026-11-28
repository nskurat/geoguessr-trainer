import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './app/App';
import { COUNTRIES, DEFAULT_COUNTRY } from './data/countries';
import { chooseCountry } from './services/country/choose';
import { negotiateLanguage } from './services/i18n/negotiate';
import { LANG_KEY, LAST_COUNTRY_KEY, localPreferences } from './services/storage/preferences';
import { LanguageProvider } from './state/LanguageContext';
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

createRoot(document.querySelector('#root')!).render(
  <StrictMode>
    <LanguageProvider initial={initialLang} preferences={preferences}>
      <App countryId={countryId} />
    </LanguageProvider>
  </StrictMode>,
);
