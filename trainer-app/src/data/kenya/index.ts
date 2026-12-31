import type { City, Country, Department, NamePattern, Region, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import outline from './outline.json';
import namePatterns from './placeNames.json';
import postcodes from './postcodes.json';
import regions from './regions.json';
import relief from './relief.json';

/*
 * Kenya: the 47 counties, codes hidden (ISO numbers, seen nowhere on the road). County outlines: IEBC via
 * OCHA COD-AB (CC BY-IGO), built by `npm run build:outline -- kenya`; the disputed Ilemi Triangle is not drawn
 * (RESEARCH.md §7). Town coordinates: GeoNames (CC BY 4.0). The seven study groups are an Area filter only (§3).
 * The `tel` set is postcodes, their first three digits, as exact codes without zones (§4, docs/specs/codes-only.md).
 * Name beginnings: `placeNames.json` (§5). No rivers.
 * `npm run validate:data` checks this data.
 */
export const kenya: Country = {
  id: 'kenya',
  name: 'Kenya',
  sets: ['dep', 'city', 'tel', 'nom'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: {
    zones: [],
    zoneByDepartement: {},
    borderDepartements: [],
    codes: postcodes,
    codeKind: 'postcode',
    codeExample: 'P.O. Box 123-{code}00',
  },
  namePatterns: namePatterns as NamePattern[],
  rivers: { rivers: [], towns: [] },
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
