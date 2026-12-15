import type { Country, Department, MetaItem } from '../../types/geo';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import meta from './meta.json';
import outline from './outline.json';

/*
 * The world page: the `meta` set (docs/specs/country-meta.md). Its "departments" are the trainer's
 * countries by ISO_A3 code, drawn from Natural Earth 1:110m (public domain) by `npm run build:world`;
 * the other countries are the muted background. Items: `meta.json`.
 */
const departments: Department[] = [
  { code: 'FRA', name: 'France', prefecture: 'Paris', lat: 46.6, lon: 2.4 },
  { code: 'DEU', name: 'Germany', prefecture: 'Berlin', lat: 51.1, lon: 10.4 },
  { code: 'POL', name: 'Poland', prefecture: 'Warsaw', lat: 52.1, lon: 19.4 },
  { code: 'PER', name: 'Peru', prefecture: 'Lima', lat: -9.2, lon: -75.0 },
  { code: 'ECU', name: 'Ecuador', prefecture: 'Quito', lat: -1.4, lon: -78.4 },
  { code: 'GTM', name: 'Guatemala', prefecture: 'Guatemala City', lat: 15.6, lon: -90.3 },
  { code: 'THA', name: 'Thailand', prefecture: 'Bangkok', lat: 15.1, lon: 101.0 },
  { code: 'VNM', name: 'Vietnam', prefecture: 'Hanoi', lat: 16.0, lon: 106.3 },
  { code: 'IDN', name: 'Indonesia', prefecture: 'Jakarta', lat: -2.5, lon: 118.0 },
  { code: 'AUS', name: 'Australia', prefecture: 'Canberra', lat: -25.7, lon: 134.5 },
  { code: 'IND', name: 'India', prefecture: 'New Delhi', lat: 22.9, lon: 79.6 },
];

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
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
