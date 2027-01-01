import type { City, Country, Cue, Department, Region, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import cues from './cues.json';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import outline from './outline.json';
import regions from './regions.json';
import relief from './relief.json';

/*
 * Bangladesh: the 64 districts, codes hidden (ISO numbers, seen nowhere on the road), and the eight divisions, which
 * the guess map draws: a study set and the Area filter (RESEARCH.md §3). District outlines: Bangladesh Bureau of
 * Statistics via OCHA COD-AB (CC BY-IGO), built by `npm run build:outline -- bangladesh`. Town coordinates: GeoNames
 * (CC BY 4.0). `signName` holds the district's name in Bengali, the last word of an address on signs (§4).
 * Visual cues with linked photos: §13. No phone codes, postcodes, rivers or name endings (§5). `npm run validate:data` checks this data.
 */
export const bangladesh: Country = {
  id: 'bangladesh',
  name: 'Bangladesh',
  sets: ['reg', 'dep', 'city', 'vis'],
  departmentCodes: 'hidden',
  signLang: 'bn',
  projectionRefLat: outline.refLat,
  departmentLabelOffsets: { '45': { dx: 16 } },
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: { zones: [], zoneByDepartement: {}, borderDepartements: [] },
  namePatterns: [],
  rivers: { rivers: [], towns: [] },
  cues: cues as Cue[],
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
