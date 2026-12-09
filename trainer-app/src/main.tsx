import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './app/App';
import { Home } from './app/Home';
import { COUNTRIES } from './data/countries';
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

const known = COUNTRIES.map((c) => c.id);
/** The country in the URL (?country=peru) opens its trainer; without one, the home page's world map. */
const countryId = chooseCountry(params.get('country'), known);
/** The country opened last, which the home page offers to continue. */
const lastCountry = chooseCountry(preferences.read(LAST_COUNTRY_KEY), known);
if (countryId) preferences.write(LAST_COUNTRY_KEY, countryId);

/** The language in the URL (?lang=en), else the one picked before, else Belarusian. */
const initialLang = negotiateLanguage({ url: params.get('lang'), saved: preferences.read(LANG_KEY) }, LANGS, DEFAULT_LANG);

createRoot(document.querySelector('#root')!).render(
  <StrictMode>
    <LanguageProvider initial={initialLang} preferences={preferences}>
      {countryId ? <App countryId={countryId} /> : <Home last={lastCountry} />}
    </LanguageProvider>
  </StrictMode>,
);
