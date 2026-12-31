import type { City, Country, Cue, Department, NamePattern, PhoneData, Region, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import cues from './cues.json';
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
 * Indonesia, as its 34 provinces were from 2012 to 2022: the 2022 split of Papua into six lies
 * wholly outside Street View coverage (RESEARCH.md §1). Province outlines: BPS via OCHA COD-AB
 * (CC BY-IGO 3.0), built by `npm run build:outline -- indonesia`. Town coordinates: GeoNames
 * (CC BY 4.0). The seven island groups are an Area filter only (§4). Area codes: seven zones by
 * the first digit after 0, the province's next digits as local prefixes (§5).
 * Visual cues (`cues.json`, §13): roofs, houses, plants and landscape tied to provinces, with linked
 * (never bundled) Wikimedia Commons photos. Name beginnings: `placeNames.json`
 * (§14). No rivers, roads or plates (§3). `npm run validate:data` checks this data.
 */
export const indonesia: Country = {
  id: 'indonesia',
  name: 'Indonesia',
  sets: ['dep', 'city', 'tel', 'nom', 'vis'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  // Island provinces: the box centre lies in open sea; put the label on Bintan/Batam and on Seram.
  departmentLabelOffsets: { KR: { dx: -23, dy: 11 }, MA: { dx: -10, dy: -31 } },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: phone as PhoneData,
  namePatterns: namePatterns as NamePattern[],
  rivers: { rivers: [], towns: [] },
  cues: cues as Cue[],
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
