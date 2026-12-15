import { COUNTRIES } from '../data/countries';
import { LANGUAGES, t } from '../i18n';
import { byName, homeHref } from '../services/country/choose';
import { useLanguage } from '../state/LanguageContext';
import { LANGS, type Lang } from '../types/i18n';

/**
 * The way back to the home page's world map, first among the preferences. On phones only the
 * globe shows; the words stay its accessible name. The language carries over in the URL.
 */
export function HomeLink() {
  useLanguage(); // Re-renders on a language switch, which also puts `?lang` in the URL.
  return (
    <a className="home-link" id="homeLink" href={homeHref(location.search)}>
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <circle cx="8" cy="8" r="6.5" />
        <path d="M1.5 8h13M8 1.5c-2.2 2.4-2.2 10.6 0 13M8 1.5c2.2 2.4 2.2 10.6 0 13" />
      </svg>
      <span>{t('home.link')}</span>
    </a>
  );
}

/**
 * The country picker. A fresh page per country keeps the trainer's state simple; the URL
 * stays shareable and keeps `?lang`, so the language carries over. The flag is on the plate
 * beside the title (`CountryPlate`), not here.
 */
export function CountryPicker({ current, countries = COUNTRIES }: { current: string; countries?: typeof COUNTRIES }) {
  const { lang } = useLanguage();
  const world = countries.filter((c) => c.kind === 'world');
  return (
    <label className="l" id="countryL" style={countries.length > 1 ? undefined : { display: 'none' }}>
      <span>{t('bar.country')}</span>
      <select
        id="country"
        value={current}
        onChange={(e) => {
          const url = new URL(location.href);
          url.searchParams.set('country', e.target.value);
          location.assign(url);
        }}
      >
        {world.length > 0 && (
          <optgroup label={t('bar.worldGroup')}>
            {world.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name[lang]}
              </option>
            ))}
          </optgroup>
        )}
        <optgroup label={t('home.countries')}>
          {byName(
            countries.filter((c) => c.kind !== 'world'),
            lang,
          ).map((c) => (
            <option key={c.id} value={c.id}>
              {c.name[lang]}
            </option>
          ))}
        </optgroup>
      </select>
    </label>
  );
}

/**
 * The language picker. Languages are listed by their own names, so anyone can find theirs
 * whatever the current language. Switching re-renders in place.
 */
export function LanguagePicker() {
  const { lang, setLang } = useLanguage();
  return (
    <label className="l" id="langL" style={LANGS.length > 1 ? undefined : { display: 'none' }}>
      <span>{t('bar.language')}</span>
      <select id="lang" value={lang} onChange={(e) => void setLang(e.target.value as Lang)}>
        {LANGS.map((l) => (
          <option key={l} value={l} lang={l}>
            {LANGUAGES[l].name}
          </option>
        ))}
      </select>
    </label>
  );
}
