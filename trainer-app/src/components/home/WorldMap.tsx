import type { CountryEntry } from '../../data/countries';
import { t } from '../../i18n';
import { useLanguage } from '../../state/LanguageContext';
import type { WorldMapData } from '../../types/geo';

interface Props {
  world: WorldMapData;
  /** The trainer's countries, in the order they are drawn and tabbed through. */
  countries: CountryEntry[];
  /** Each country's link. */
  href: (id: string) => string;
  /** The country pointed at or focused, here or in the list; it is lit and named. */
  active: string | null;
  onActive: (id: string | null) => void;
}

/**
 * The world in muted land with the trainer's countries lit, each a link to its trainer. A pin
 * on every one keeps the small ones (Guatemala, Ecuador) findable and easy to hit; the name
 * shows beside the pin of the country pointed at or focused.
 */
export function WorldMap({ world, countries, href, active, onActive }: Props) {
  const { lang } = useLanguage();
  const shown = countries.filter((c) => world.countries[c.id]);
  const named = active ? shown.find((c) => c.id === active) : undefined;
  const pin = named && world.countries[named.id];
  const [, , width] = world.viewBox.split(' ').map(Number);
  return (
    <svg className="world" id="world" viewBox={world.viewBox} role="group" aria-label={t('home.mapLabel')}>
      <path className="wm-sea" d={world.sphere} />
      <path className="wm-land" d={world.land} />
      {shown.map((c) => {
        const { d, x, y } = world.countries[c.id];
        return (
          <a
            key={c.id}
            id={`wm-${c.id}`}
            className={c.id === active ? 'wm-c on' : 'wm-c'}
            href={href(c.id)}
            aria-label={c.name[lang]}
            onPointerEnter={() => onActive(c.id)}
            onPointerLeave={() => onActive(null)}
            onFocus={() => onActive(c.id)}
            onBlur={() => onActive(null)}
          >
            <path className="wm-shape" d={d} />
            <circle className="wm-hit" cx={x} cy={y} r={12} />
            <circle className="wm-pin" cx={x} cy={y} r={3.2} />
          </a>
        );
      })}
      {named && pin && (
        <text
          className="wm-name"
          aria-hidden="true"
          x={pin.x > width - 140 ? pin.x - 9 : pin.x + 9}
          y={pin.y + 4}
          textAnchor={pin.x > width - 140 ? 'end' : 'start'}
        >
          {named.name[lang]}
        </text>
      )}
    </svg>
  );
}
