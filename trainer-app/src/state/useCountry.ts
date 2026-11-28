import { useEffect, useState } from 'react';
import { COUNTRIES } from '../data/countries';
import type { Country } from '../types/geo';

export interface CountryState {
  country: Country | null;
  error: unknown;
}

/** Lazily loads the country `id` (its data is a separate chunk). */
export function useCountry(id: string, countries = COUNTRIES): CountryState {
  const [state, setState] = useState<CountryState & { id: string | null }>({ id: null, country: null, error: null });

  useEffect(() => {
    let live = true;
    const entry = countries.find((c) => c.id === id);
    const load = entry ? entry.load() : Promise.reject(new Error(`Unknown country ${id}`));
    load.then(
      (country) => live && setState({ id, country, error: null }),
      (error: unknown) => live && setState({ id, country: null, error }),
    );
    return () => {
      live = false;
    };
  }, [id, countries]);

  return state.id === id ? { country: state.country, error: state.error } : { country: null, error: null };
}
