import { COUNTRIES, type CountryEntry } from '../data/countries';
import { t } from '../i18n';
import type { CountryIndex } from '../services/country/countryIndex';
import { LocatorMap } from './LocatorMap';

interface Props {
  /** The registry id: the flag and guide are there before the country's data loads. */
  country: string;
  /** Null while the country loads. */
  ix: CountryIndex | null;
  countries?: CountryEntry[];
}

/**
 * The country's plate beside the title: its locator map with the flag pinned to a corner. Both
 * identify the country; neither is a control (the flag is decorative, the map is an image).
 */
export function CountryPlate({ country, ix, countries = COUNTRIES }: Props) {
  const flag = countries.find((c) => c.id === country)?.flag;
  return (
    <div className="plate">
      <LocatorMap ix={ix} />
      {flag && <img className="country-flag" src={flag} alt="" aria-hidden="true" />}
    </div>
  );
}

/** The link to the country's outside study guide (Plonkit), under the title; nothing without one. */
export function GuideLink({ country, countries = COUNTRIES }: Omit<Props, 'ix'>) {
  const guide = countries.find((c) => c.id === country)?.guide;
  if (!guide) return null;
  const label = t('guide.link', { name: guide.name });
  // The accessible name starts with the visible words, then says where the link opens.
  return (
    <a className="guide" id="guide" href={guide.url} target="_blank" rel="noopener noreferrer" aria-label={`${label} ${t('guide.newTab')}`}>
      {label}
      <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path d="M4 2h6v6M10 2 3 9" />
      </svg>
    </a>
  );
}
