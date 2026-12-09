import type { Country } from '../types/geo';
import type { Lang } from '../types/i18n';

/**
 * Every country the trainer offers. Each one's data loads only when it is picked; `name`
 * is shown in the picker before that, so it repeats each `copy.<lang>.countryName`
 * (`npm run validate:data` checks they match).
 */
export const COUNTRIES: { id: string; name: Record<Lang, string>; flag: string; load: () => Promise<Country> }[] = [
  {
    id: 'france',
    name: { en: 'France', be: 'Францыя', ru: 'Франция' },
    flag: new URL('./france/flag.svg', import.meta.url).href,
    load: () => import('./france').then((m) => m.france),
  },
  { id: 'peru', name: { en: 'Peru', be: 'Перу', ru: 'Перу' }, flag: new URL('./peru/flag.svg', import.meta.url).href, load: () => import('./peru').then((m) => m.peru) },
  {
    id: 'germany',
    name: { en: 'Germany', be: 'Германія', ru: 'Германия' },
    flag: new URL('./germany/flag.svg', import.meta.url).href,
    load: () => import('./germany').then((m) => m.germany),
  },
  {
    id: 'poland',
    name: { en: 'Poland', be: 'Польшча', ru: 'Польша' },
    flag: new URL('./poland/flag.svg', import.meta.url).href,
    load: () => import('./poland').then((m) => m.poland),
  },
  {
    id: 'guatemala',
    name: { en: 'Guatemala', be: 'Гватэмала', ru: 'Гватемала' },
    flag: new URL('./guatemala/flag.svg', import.meta.url).href,
    load: () => import('./guatemala').then((m) => m.guatemala),
  },
  {
    id: 'thailand',
    name: { en: 'Thailand', be: 'Тайланд', ru: 'Таиланд' },
    flag: new URL('./thailand/flag.svg', import.meta.url).href,
    load: () => import('./thailand').then((m) => m.thailand),
  },
  {
    id: 'vietnam',
    name: { en: 'Vietnam', be: 'В’етнам', ru: 'Вьетнам' },
    flag: new URL('./vietnam/flag.svg', import.meta.url).href,
    load: () => import('./vietnam').then((m) => m.vietnam),
  },
  {
    id: 'indonesia',
    name: { en: 'Indonesia', be: 'Інданезія', ru: 'Индонезия' },
    flag: new URL('./indonesia/flag.svg', import.meta.url).href,
    load: () => import('./indonesia').then((m) => m.indonesia),
  },
  {
    id: 'ecuador',
    name: { en: 'Ecuador', be: 'Эквадор', ru: 'Эквадор' },
    flag: new URL('./ecuador/flag.svg', import.meta.url).href,
    load: () => import('./ecuador').then((m) => m.ecuador),
  },
];

export const DEFAULT_COUNTRY = 'france';
