import type { ReactNode } from 'react';
import { t, th } from '../i18n';
import type { CountryIndex } from '../services/country/countryIndex';
import { setLabel } from '../services/trainer/items';
import type { StudySet } from '../types/trainer';
import { Segmented } from './Segmented';

interface Props {
  /** The country and language pickers. */
  prefs: ReactNode;
  /** Null while the country loads. */
  ix: CountryIndex | null;
  set?: StudySet;
  onSet?: (set: StudySet) => void;
}

/** Title, subtitle, the app preferences and the study-set buttons. */
export function Header({ prefs, ix, set, onSet }: Props) {
  return (
    <header>
      <div className="prefs">{prefs}</div>
      <div className="titlebox">
        <h1 id="title" dangerouslySetInnerHTML={ix ? { __html: th('app.h1', { country: ix.copy.countryName }) } : undefined} />
        <p className="sub" id="subtitle">
          {ix?.copy.subtitle}
        </p>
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
