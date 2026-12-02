import { useEffect, useMemo } from 'react';
import { CountryPicker, LanguagePicker } from '../components/Prefs';
import { Header } from '../components/Header';
import { LocatorMap } from '../components/LocatorMap';
import { t } from '../i18n';
import { indexCountry } from '../services/country/countryIndex';
import { LocalTrainerStorage } from '../services/storage/trainerStorage';
import { useLanguage } from '../state/LanguageContext';
import { useCountry } from '../state/useCountry';
import { Trainer } from './Trainer';

/** Loads the country and runs the trainer in the active language; the layout with a message meanwhile. */
export function App({ countryId }: { countryId: string }) {
  const { lang } = useLanguage();
  const { country, error } = useCountry(countryId);
  const ix = useMemo(() => (country ? indexCountry(country, lang) : null), [country, lang]);
  const storage = useMemo(() => (country ? new LocalTrainerStorage(country.id) : null), [country]);

  useEffect(() => {
    if (error) console.error(error);
  }, [error]);

  const prefs = (
    <>
      <CountryPicker current={countryId} />
      <LocatorMap ix={ix} />
      <LanguagePicker />
    </>
  );
  if (ix && storage) return <Trainer ix={ix} storage={storage} prefs={prefs} />;
  return (
    <>
      <Header prefs={prefs} ix={null} />
      <div className="bar"></div>
      <div className="app">
        <div className="mapbox" id="box">
          <div className="msg" id="msg">
            {error ? t('app.startFailed') : t('app.loadingMap')}
          </div>
        </div>
        <div id="prompt" className="card"></div>
        <div id="more"></div>
      </div>
    </>
  );
}
