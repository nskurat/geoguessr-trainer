import { t } from '../i18n';
import type { CountryIndex } from '../services/country/countryIndex';

/**
 * The country on its continent beside the country picker: an informative image, not a
 * control. Drawn from the country's `locator.json` (Natural Earth); the colours are tokens, so
 * it follows the theme. While the country loads (`ix` null) an empty frame holds the space.
 */
export function LocatorMap({ ix }: { ix: CountryIndex | null }) {
  if (!ix) return <span className="locator" aria-hidden="true" />;
  const { locator } = ix.country;
  const area = ix.copy.area;
  if (!locator || !area) return null;
  return (
    <svg
      className="locator"
      id="locator"
      role="img"
      aria-label={t('locator.label', { country: ix.copy.countryName, area })}
      viewBox={locator.viewBox}
      preserveAspectRatio="xMidYMid slice"
      focusable="false"
    >
      <path className="lo-nb" d={locator.neighbours} />
      <path className="lo-me" d={locator.country} />
    </svg>
  );
}
