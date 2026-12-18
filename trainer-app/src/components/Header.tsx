import type { ReactNode } from 'react';
import { isWorld } from '../data/countries';
import { t, th } from '../i18n';
import type { CountryIndex } from '../services/country/countryIndex';
import { setLabel } from '../services/trainer/items';
import type { StudySet } from '../types/trainer';
import { CountryPlate } from './CountryPlate';
import { GuideAndMaps } from './GuideAndMaps';
import { Segmented } from './Segmented';

interface Props {
  /** The registry id of the country shown. */
  country: string;
  /** The country and language pickers. */
  prefs: ReactNode;
  /** Null while the country loads. */
  ix: CountryIndex | null;
  set?: StudySet;
  onSet?: (set: StudySet) => void;
}

/** The country's plate, title, subtitle and the guide and maps button; the app preferences; the study-set buttons. */
export function Header({ country, prefs, ix, set, onSet }: Props) {
  return (
    <header>
      <div className="prefs">{prefs}</div>
      <div className="titlebox">
        {!isWorld(country) && <CountryPlate country={country} ix={ix} />}
        <h1
          id="title"
          dangerouslySetInnerHTML={
            ix ? { __html: th(isWorld(country) ? 'app.worldH1' : 'app.h1', { country: ix.copy.countryName }) } : undefined
          }
        />
        <p className="sub" id="subtitle">
          {ix?.copy.subtitle}
        </p>
        <GuideAndMaps country={country} ix={ix} />
      </div>
      {ix && set && onSet ? (
        <Segmented
          id="setSeg"
          big
          label={t('bar.whatToStudy')}
          options={ix.country.sets.map((s) => ({ value: s, label: setLabel(ix, s) }))}
          value={set}
          onChange={onSet}
        />
      ) : (
        <div className="seg big" id="setSeg" role="group" aria-label={t('bar.whatToStudy')}></div>
      )}
    </header>
  );
}
