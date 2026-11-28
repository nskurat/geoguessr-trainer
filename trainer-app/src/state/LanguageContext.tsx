import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { currentLanguage, setLanguage } from '../i18n';
import { LANG_KEY, type PreferenceStorage } from '../services/storage/preferences';
import { SOURCE_LANG, type Lang } from '../types/i18n';

export interface LanguageValue {
  /** The active interface language; `t()` and `th()` speak it. */
  lang: Lang;
  /** Switches the language live, remembers it and puts it in the URL (`?lang=`). */
  setLang: (lang: Lang) => Promise<void>;
}

const LanguageContext = createContext<LanguageValue | null>(null);

/** Loads `lang`'s catalogue, falling back to English if it fails, and returns what is active. */
async function activate(lang: Lang): Promise<Lang> {
  try {
    await setLanguage(lang);
  } catch {
    await setLanguage(SOURCE_LANG); // The catalogue failed to load: stay usable in English.
  }
  return currentLanguage();
}

interface Props {
  initial: Lang;
  preferences: PreferenceStorage;
  children: ReactNode;
}

/**
 * The active interface language as context. Children render once the first catalogue has
 * loaded; switching re-renders them in place (state such as a round in progress is kept).
 */
export function LanguageProvider({ initial, preferences, children }: Props) {
  const [lang, setLangState] = useState<Lang | null>(null);

  useEffect(() => {
    let live = true;
    activate(initial).then((l) => live && setLangState(l));
    return () => {
      live = false;
    };
  }, [initial]);

  const setLang = useCallback(
    async (next: Lang) => {
      preferences.write(LANG_KEY, next);
      const url = new URL(location.href);
      url.searchParams.set('lang', next);
      history.replaceState(history.state, '', url);
      setLangState(await activate(next));
    },
    [preferences],
  );

  const value = useMemo(() => (lang ? { lang, setLang } : null), [lang, setLang]);
  if (!value) return null;
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** The active language and the switch; components that call `t()` use it to re-render on a switch. */
export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage outside LanguageProvider');
  return value;
}
