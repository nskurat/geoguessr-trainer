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
import successors from './successors.json';
import relief from './relief.json';

/*
 * Vietnam, as its 63 provinces were before the 1 July 2025 merger: nearly all imagery, shop-sign
 * addresses, area codes and plate codes resolve to them (RESEARCH.md §0). The 34 provinces since
 * 2025 (`successors`, unions of whole old ones) are named on each card and are the `suc` set: the map
 * players guess on, as Google Maps draws it (§4, docs/specs/successors.md). Province outlines: geoBoundaries
 * (public domain), built by `npm run build:outline -- vietnam`. Town coordinates: GeoNames
 * (CC BY 4.0). The eight traditional regions are an Area filter only (§4). Area codes: ten zones
 * by the digit after 02, the province's last digit as a local prefix (§5).
 * Name beginnings: `placeNames.json` (§13). No rivers or roads (§3). `npm run validate:data` checks this data.
 */
export const vietnam: Country = {
  id: 'vietnam',
  name: 'Vietnam',
  sets: ['dep', 'suc', 'city', 'tel', 'nom'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  successors: successors as Region[],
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
