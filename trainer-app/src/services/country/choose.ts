/** Where the country can come from, in priority order. */
export interface CountrySources {
  /** `?country=` from the URL. */
  url?: string | null;
  /** The country picked last time. */
  saved?: string | null;
}

/** The country to open: the URL's if known, else the last one picked if known, else `fallback`. */
export function chooseCountry(sources: CountrySources, known: readonly string[], fallback: string): string {
  const ok = (id: string | null | undefined): id is string => !!id && known.includes(id);
  if (ok(sources.url)) return sources.url;
  if (ok(sources.saved)) return sources.saved;
  return fallback;
}
