import type { Country } from '../types/geo';
import type { Lang } from '../types/i18n';

/** An outside study guide for a country: its site's name (a brand, never translated) and page. */
export interface CountryGuide {
  name: string;
  url: string;
}

/** A country in the registry: what the header shows before its data loads, and the loader. */
export interface CountryEntry {
  id: string;
  name: Record<Lang, string>;
  flag?: string;
  /** The world page (Country meta), listed apart from the trainer's countries. */
  kind?: 'world';
  /** Linked beside the title, opened in a new tab. */
  guide?: CountryGuide;
  load: () => Promise<Country>;
}

const plonkit = (page: string): CountryGuide => ({ name: 'Plonkit', url: `https://www.plonkit.net/${page}` });

/**
 * Every country the trainer offers. Each one's data loads only when it is picked; `name`
 * is shown in the picker before that, so it repeats each `copy.<lang>.countryName`
 * (`npm run validate:data` checks they match).
 */
export const COUNTRIES: CountryEntry[] = [
  {
    id: 'world',
    kind: 'world',
    name: { en: 'Country meta', be: 'Мета краін', ru: 'Мета стран' },
    load: () => import('./world/index').then((m) => m.world),
  },
  {
    id: 'france',
    name: { en: 'France', be: 'Францыя', ru: 'Франция' },
    flag: new URL('./france/flag.svg', import.meta.url).href,
    guide: plonkit('france'),
    load: () => import('./france').then((m) => m.france),
  },
  {
    id: 'peru',
    name: { en: 'Peru', be: 'Перу', ru: 'Перу' },
    flag: new URL('./peru/flag.svg', import.meta.url).href,
    guide: plonkit('peru'),
    load: () => import('./peru').then((m) => m.peru),
  },
  {
    id: 'germany',
    name: { en: 'Germany', be: 'Германія', ru: 'Германия' },
    flag: new URL('./germany/flag.svg', import.meta.url).href,
    guide: plonkit('germany'),
    load: () => import('./germany').then((m) => m.germany),
  },
  {
    id: 'poland',
    name: { en: 'Poland', be: 'Польшча', ru: 'Польша' },
    flag: new URL('./poland/flag.svg', import.meta.url).href,
    guide: plonkit('poland'),
    load: () => import('./poland').then((m) => m.poland),
  },
  {
    id: 'czechia',
    name: { en: 'Czechia', be: 'Чэхія', ru: 'Чехия' },
    flag: new URL('./czechia/flag.svg', import.meta.url).href,
    guide: plonkit('czechia'),
    load: () => import('./czechia').then((m) => m.czechia),
  },
  {
    id: 'guatemala',
    name: { en: 'Guatemala', be: 'Гватэмала', ru: 'Гватемала' },
    flag: new URL('./guatemala/flag.svg', import.meta.url).href,
    guide: plonkit('guatemala'),
    load: () => import('./guatemala').then((m) => m.guatemala),
  },
  {
    id: 'thailand',
    name: { en: 'Thailand', be: 'Тайланд', ru: 'Таиланд' },
    flag: new URL('./thailand/flag.svg', import.meta.url).href,
    guide: plonkit('thailand'),
    load: () => import('./thailand').then((m) => m.thailand),
  },
  {
    id: 'vietnam',
    name: { en: 'Vietnam', be: 'В’етнам', ru: 'Вьетнам' },
    flag: new URL('./vietnam/flag.svg', import.meta.url).href,
    guide: plonkit('vietnam'),
    load: () => import('./vietnam').then((m) => m.vietnam),
  },
  {
    id: 'indonesia',
    name: { en: 'Indonesia', be: 'Інданезія', ru: 'Индонезия' },
    flag: new URL('./indonesia/flag.svg', import.meta.url).href,
    guide: plonkit('indonesia'),
    load: () => import('./indonesia').then((m) => m.indonesia),
  },
  {
    id: 'ecuador',
    name: { en: 'Ecuador', be: 'Эквадор', ru: 'Эквадор' },
    flag: new URL('./ecuador/flag.svg', import.meta.url).href,
    guide: plonkit('ecuador'),
    load: () => import('./ecuador').then((m) => m.ecuador),
  },
  {
    id: 'australia',
    name: { en: 'Australia', be: 'Аўстралія', ru: 'Австралия' },
    flag: new URL('./australia/flag.svg', import.meta.url).href,
    guide: plonkit('australia'),
    load: () => import('./australia').then((m) => m.australia),
  },
  {
    id: 'india',
    name: { en: 'India', be: 'Індыя', ru: 'Индия' },
    flag: new URL('./india/flag.svg', import.meta.url).href,
    guide: plonkit('india'),
    load: () => import('./india').then((m) => m.india),
  },
  {
    id: 'brazil',
    name: { en: 'Brazil', be: 'Бразілія', ru: 'Бразилия' },
    flag: new URL('./brazil/flag.svg', import.meta.url).href,
    guide: plonkit('brazil'),
    load: () => import('./brazil').then((m) => m.brazil),
  },
  {
    id: 'slovakia',
    name: { en: 'Slovakia', be: 'Славакія', ru: 'Словакия' },
    flag: new URL('./slovakia/flag.svg', import.meta.url).href,
    guide: plonkit('slovakia'),
    load: () => import('./slovakia').then((m) => m.slovakia),
  },
  {
    id: 'kenya',
    name: { en: 'Kenya', be: 'Кенія', ru: 'Кения' },
    flag: new URL('./kenya/flag.svg', import.meta.url).href,
    guide: plonkit('kenya'),
    load: () => import('./kenya').then((m) => m.kenya),
  },
  {
    id: 'usa',
    name: { en: 'United States', be: 'ЗША', ru: 'США' },
    flag: new URL('./usa/flag.svg', import.meta.url).href,
    guide: plonkit('united-states'),
    load: () => import('./usa').then((m) => m.usa),
  },
  {
    id: 'bangladesh',
    name: { en: 'Bangladesh', be: 'Бангладэш', ru: 'Бангладеш' },
    flag: new URL('./bangladesh/flag.svg', import.meta.url).href,
    guide: plonkit('bangladesh'),
    load: () => import('./bangladesh').then((m) => m.bangladesh),
  },
];

export const TRAINER_COUNTRIES = COUNTRIES.filter((c) => c.kind !== 'world');
export const WORLD = COUNTRIES.find((c) => c.kind === 'world');

/** Whether a registry id is the world page (Country meta), not a trainer country. */
export const isWorld = (id: string) => WORLD?.id === id;
