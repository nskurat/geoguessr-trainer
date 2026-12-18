import type { City, Country, Department, PhoneData, Region, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import outline from './outline.json';
import phone from './phone.json';
import regions from './regions.json';
import relief from './relief.json';

/*
 * Ecuador: the 23 mainland provinces; Galápagos (trekker coverage only, ~1,000 km offshore) is
 * left off the map (RESEARCH.md §4). Each card shows the province's plate letter, the first letter
 * on its plates and taxis (§2). Province outlines: geoBoundaries (CC0), built by
 * `npm run build:outline -- ecuador`. Town coordinates: GeoNames (CC BY 4.0). Costa / Sierra /
 * Amazonía are an Area filter only (§3). Area codes: six zones of whole provinces (§5).
 * No rivers, name patterns or roads (§3). `npm run validate:data` checks this data.
 */
export const ecuador: Country = {
  id: 'ecuador',
  name: 'Ecuador',
  sets: ['dep', 'city', 'tel'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: phone as PhoneData,
  namePatterns: [],
  rivers: { rivers: [], towns: [] },
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
