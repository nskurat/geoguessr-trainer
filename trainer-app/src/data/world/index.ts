import type { Country, Department, MetaItem, TrainingMap } from '../../types/geo';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import maps from './maps.json';
import meta from './meta.json';
import outline from './outline.json';

/*
 * The world page: the `meta` set (docs/specs/country-meta.md). Its "departments" are the trainer's
 * countries by ISO_A3 code, drawn from Natural Earth 1:110m (public domain) by `npm run build:world`, which also writes the list (`outline.units`);
 * the other countries are the muted background. Items: `meta.json`.
 */
const departments: Department[] = outline.units.map((u) => ({ ...u, prefecture: '' }));

export const world: Country = {
  id: 'world',
  name: 'Country meta',
  sets: ['meta'],
  departmentCodes: 'hidden',
  projectionRefLat: 0,
  outline: {
    viewBox: outline.viewBox,
    locations: outline.locations,
    background: outline.background,
    pins: outline.pins as unknown as Record<string, [number, number]>,
  },
  departments,
  cities: [],
  phone: { zones: [], zoneByDepartement: {}, borderDepartements: [] },
  namePatterns: [],
  rivers: { rivers: [], towns: [] },
  meta: meta as MetaItem[],
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
