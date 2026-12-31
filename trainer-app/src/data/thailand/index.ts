import type { City, Country, Department, NamePattern, PhoneData, Region, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import outline from './outline.json';
import phone from './phone.json';
import namePatterns from './placeNames.json';
import regions from './regions.json';
import relief from './relief.json';

/*
 * Thailand. Province outlines: Natural Earth 1:10m (public domain), built by
 * `npm run build:outline -- thailand`. Town coordinates: GeoNames (CC BY 4.0). Area codes:
 * the NBTC numbering plan. Facts, sources and confidence notes: RESEARCH.md.
 * `npm run validate:data` checks this data.
 * No river set (town names do not carry rivers, the plains look alike; the Mekong border is a
 * tip): RESEARCH.md §3. Name beginnings: `placeNames.json` (§10).
 * The six official geographic regions are an Area filter only (§4). `plate` holds what players
 * read in Thai script: the province name (as on licence plates) and its rural-road prefix.
 */
export const thailand: Country = {
  id: 'thailand',
  name: 'Thailand',
  sets: ['dep', 'city', 'tel', 'nom'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: phone as PhoneData,
  namePatterns: namePatterns as NamePattern[],
  rivers: { rivers: [], towns: [] },
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
