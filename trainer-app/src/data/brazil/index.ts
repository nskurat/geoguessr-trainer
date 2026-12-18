import type { City, Country, Cue, Department, PhoneData, Region, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import cues from './cues.json';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import outline from './outline.json';
import phone from './phone.json';
import regions from './regions.json';
import relief from './relief.json';

/*
 * Brazil: the 27 units (26 states and the Federal District), codes shown as signs and Google Maps show
 * them (RESEARCH.md §1, §3). Outlines: Natural Earth admin-1 (public domain), built by
 * `npm run build:outline -- brazil`; Fernando de Noronha, which NE puts in the wrong state, is not drawn
 * (§4). Town coordinates: GeoNames (CC BY 4.0). The five IBGE regions are an Area filter only (§3).
 * Area codes: nine zones by the first DDD digit, each state's codes as local prefixes (§3, §5).
 * Visual cues (`cues.json`, §12): landscape, palms, crops and German-style houses, with linked photos.
 * No rivers or name patterns (§3). `npm run validate:data` checks this data.
 */
export const brazil: Country = {
  id: 'brazil',
  name: 'Brazil',
  sets: ['dep', 'city', 'tel', 'vis'],
  departmentCodes: 'shown',
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: phone as PhoneData,
  namePatterns: [],
  rivers: { rivers: [], towns: [] },
  cues: cues as Cue[],
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
