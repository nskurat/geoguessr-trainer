import { useEffect, useRef, useState } from 'react';
import { COUNTRIES, isWorld, type CountryEntry, type CountryGuide } from '../data/countries';
import { t } from '../i18n';
import type { CountryIndex } from '../services/country/countryIndex';
import { MAP_GROUPS, type TrainingMap } from '../types/geo';

interface Props {
  /** The registry id: the guide is there before the country's data loads. */
  country: string;
  /** Null while the country loads. */
  ix: CountryIndex | null;
  countries?: CountryEntry[];
}

/** The button under the title that opens everything outside the trainer: the guide and the maps to play. */
export function GuideAndMaps({ country, ix, countries = COUNTRIES }: Props) {
  const [open, setOpen] = useState(false);
  const guide = countries.find((c) => c.id === country)?.guide;
  return (
    <>
      <button type="button" className="guide" id="guide" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {t(guide ? 'maps.button' : 'maps.buttonWorld')}
      </button>
      {open && <MapsDialog country={country} ix={ix} guide={guide} onClose={() => setOpen(false)} />}
    </>
  );
}

/** The popup (a sheet at the bottom on phones); Esc, the backdrop or the cross closes it. */
function MapsDialog({ country, ix, guide, onClose }: Omit<Props, 'countries'> & { guide?: CountryGuide; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open && typeof d.showModal === 'function') d.showModal();
  }, []);
  const world = isWorld(country);
  const heading = { whole: t(world ? 'maps.wholeWorld' : 'maps.whole'), clues: t('maps.clues'), topic: t('maps.topic') };
  return (
    <dialog
      ref={ref}
      className="maps-dialog"
      aria-labelledby="mapsTitle"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="maps-body">
        <div className="maps-head">
          <h2 id="mapsTitle">{ix ? t(guide ? 'maps.title' : 'maps.titleWorld', { country: ix.copy.countryName }) : t('maps.button')}</h2>
          <button type="button" className="maps-close" aria-label={t('photo.close')} onClick={() => ref.current?.close()}>
            <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <path d="M2 2l8 8M10 2l-8 8" />
            </svg>
          </button>
        </div>
        {guide && (
          <section>
            <h3>{t('maps.read')}</h3>
            <ul>
              <li>
                <OutLink href={guide.url} name={t('guide.link', { name: guide.name })} />
              </li>
            </ul>
          </section>
        )}
        {!ix && <p className="k">{t('panel.loading')}</p>}
        {MAP_GROUPS.map((group) => {
          const maps = ix?.country.maps.filter((m) => m.group === group) ?? [];
          if (!maps.length) return null;
          return (
            <section key={group}>
              <h3>{heading[group]}</h3>
              {group === 'clues' && maps.some((m) => m.learnable) && (
                <p className="maps-note">
                  {t('maps.script')}{' '}
                  <a href="https://learnablemeta.com/" target="_blank" rel="noopener noreferrer" aria-label={`LearnableMeta ${t('guide.newTab')}`}>
                    LearnableMeta
                  </a>
                </p>
              )}
              <ul>
                {maps.map((m) => (
                  <li key={m.id}>
                    <OutLink href={`https://www.geoguessr.com/maps/${m.id}`} name={m.name} detail={detailOf(m)} learnable={m.learnable} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </dialog>
  );
}

const detailOf = (m: TrainingMap) =>
  [t(`maps.about.${m.about}`), m.by, t('maps.size', { n: m.size })].filter(Boolean).join(' · ');

/** A whole row as one link out, in a new tab; its accessible name says so. */
function OutLink({ href, name, detail, learnable }: { href: string; name: string; detail?: string; learnable?: boolean }) {
  const label = [name, detail, learnable && t('maps.learnable'), t('guide.newTab')].filter(Boolean).join(', ');
  return (
    <a className="maps-row" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <span>
        <b>{name}</b>
        {detail && <small>{detail}</small>}
      </span>
      {learnable && <span className="maps-tag">{t('maps.learnable')}</span>}
      <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path d="M4 2h6v6M10 2 3 9" />
      </svg>
    </a>
  );
}
