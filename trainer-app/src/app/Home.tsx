import { useEffect, useMemo, useState } from 'react';
import { LanguagePicker } from '../components/Prefs';
import { WorldMap } from '../components/home/WorldMap';
import { TRAINER_COUNTRIES, WORLD, type CountryEntry } from '../data/countries';
import { t, th } from '../i18n';
import { byName, countryHref } from '../services/country/choose';
import { useLanguage } from '../state/LanguageContext';
import type { WorldMapData } from '../types/geo';

/** The world map loads with the home page only, so it never weighs on a trainer page. */
const loadWorld = (): Promise<WorldMapData> => import('../data/world.json').then((m) => m.default as WorldMapData);

interface Props {
  /** The country opened last time, offered first; null if none. */
  last: string | null;
  countries?: CountryEntry[];
  load?: () => Promise<WorldMapData>;
}

/**
 * The home page: the world with the trainer's countries lit, each opening its trainer, and
 * the same countries as a list below (flags, names A–Z, the last one marked) for small screens,
 * keyboards and screen readers. Pointing at a country in either one lights it in both.
 */
export function Home({ last, countries = TRAINER_COUNTRIES, load = loadWorld }: Props) {
  const { lang } = useLanguage();
  const [world, setWorld] = useState<WorldMapData | null>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    load().then(
      (w) => live && setWorld(w),
      (e: unknown) => {
        console.error(e);
        if (live) setFailed(true);
      },
    );
    return () => {
      live = false;
    };
  }, [load]);

  useEffect(() => {
    document.title = t('home.title');
  }, [lang]);

  const sorted = useMemo(() => byName(countries, lang), [countries, lang]);
  // Rendered after a language switch too, which puts `?lang` in the URL.
  const href = (id: string) => countryHref(location.search, id);

  return (
    <>
      <header>
        <div className="prefs">
          <LanguagePicker />
        </div>
        <div className="titlebox home-title">
          <h1 id="title" dangerouslySetInnerHTML={{ __html: th('home.h1') }} />
          <p className="sub" id="subtitle">
            {t('home.sub')}
          </p>
        </div>
      </header>
      <div className="worldbox">
        {world ? (
          <WorldMap world={world} countries={sorted} href={href} active={active} onActive={setActive} />
        ) : (
          <div className="msg">{failed ? t('home.mapFailed') : t('app.loadingMap')}</div>
        )}
      </div>
      {WORLD && (
        <a className="home-meta" id="homeMeta" href={href(WORLD.id)}>
          <b>{WORLD.name[lang]}</b>
          <span>{t('home.metaLine')}</span>
          {WORLD.id === last && <span className="home-last">{t('home.continue')}</span>}
        </a>
      )}
      <h2 className="home-h2">{t('home.countries')}</h2>
      <ul className="home-list" id="homeList">
        {sorted.map((c) => (
          <li key={c.id}>
            <a
              className={c.id === active ? 'home-card on' : 'home-card'}
              href={href(c.id)}
              onPointerEnter={() => setActive(c.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(c.id)}
              onBlur={() => setActive(null)}
            >
              <img className="country-flag" src={c.flag} alt="" aria-hidden="true" />
              <span className="home-name">
                {c.name[lang]}
                {c.id === last && <span className="home-last">{t('home.continue')}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="hint credits">{t('home.credit')}</p>
    </>
  );
}
