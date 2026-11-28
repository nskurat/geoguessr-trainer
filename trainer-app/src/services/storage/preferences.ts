import type { StorageLike } from './trainerStorage';

/** App-wide preferences (not per country): the country picked last and the interface language. */
export const LAST_COUNTRY_KEY = 'geotrainer_country';
export const LANG_KEY = 'geotrainer_lang';

/** Reads and writes app-wide preferences; swap the adapter to keep them elsewhere. */
export interface PreferenceStorage {
  read(key: string): string | null;
  write(key: string, value: string): void;
}

function browserStorage(): StorageLike | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null; // Accessing localStorage throws when site data is blocked.
  }
}

/**
 * Preferences in localStorage. Blocked or failing storage reads as nothing and drops
 * writes: the defaults apply and the URL still carries the choice.
 */
export function localPreferences(storage: () => StorageLike | null = browserStorage): PreferenceStorage {
  return {
    read(key) {
      try {
        return storage()?.getItem(key) ?? null;
      } catch {
        return null;
      }
    },
    write(key, value) {
      try {
        storage()?.setItem(key, value);
      } catch {
        // Not remembered; the URL still works.
      }
    },
  };
}
