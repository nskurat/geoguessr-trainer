/**
 * The country named by `id` if the registry knows it, else null. With the URL's `?country=`
 * this picks the trainer to open (null: the home page); with the saved choice, the country
 * the home page offers to continue.
 */
export function chooseCountry(id: string | null | undefined, known: readonly string[]): string | null {
  return id && known.includes(id) ? id : null;
}

/** The link from `search` back to the home page: the query without `country`, so the language stays. */
export function homeHref(search: string): string {
  const params = new URLSearchParams(search);
  params.delete('country');
  const rest = params.toString();
  return rest ? `?${rest}` : '.';
}

/**
 * The link from `search` (the current query, `?lang=be` or empty) to `country`'s trainer:
 * the query with `country` set, so the language and anything else carry over.
 */
export function countryHref(search: string, country: string): string {
  const params = new URLSearchParams(search);
  params.set('country', country);
  return `?${params}`;
}

/** Countries A–Z by their name in `lang`, as the home page and the country picker list them. */
export function byName<T extends { name: Record<string, string> }>(countries: readonly T[], lang: string): T[] {
  const collator = new Intl.Collator(lang);
  return [...countries].sort((a, b) => collator.compare(a.name[lang], b.name[lang]));
}
