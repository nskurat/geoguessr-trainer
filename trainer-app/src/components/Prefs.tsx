import { COUNTRIES } from '../data/countries';
import { LANGUAGES, t } from '../i18n';
import { useLanguage } from '../state/LanguageContext';
import { LANGS, type Lang } from '../types/i18n';

/**
 * The country picker. A fresh page per country keeps the trainer's state simple; the URL
 * stays shareable and keeps `?lang`, so the language carries over.
 */
export function CountryPicker({ current, countries = COUNTRIES }: { current: string; countries?: typeof COUNTRIES }) {
  const { lang } = useLanguage();
  const flag = countries.find((c) => c.id === current)?.flag;
  return (
    <label className="l" id="countryL" style={countries.length > 1 ? undefined : { display: 'none' }}>
      <span>{t('bar.country')}</span>
      {flag && <img className="country-flag" src={flag} alt="" aria-hidden="true" />}
      <select
        id="country"
        value={current}
        onChange={(e) => {
          const url = new URL(location.href);
          url.searchParams.set('country', e.target.value);
          location.assign(url);
        }}
      >
        {countries.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name[lang]}
          </option>
        ))}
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
