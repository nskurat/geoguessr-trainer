import type { City, Country, Cue, Department, NamePattern, Region, Relief, ScriptItem, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import cues from './cues.json';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import outline from './outline.json';
import namePatterns from './placeNames.json';
import regions from './regions.json';
import relief from './relief.json';
import scripts from './scripts.json';

/*
 * India: the 28 states and 8 union territories as of 2020 (RESEARCH.md §3), on the de facto
 * borders, with the Siachen Glacier left off (owner, 2026-12-12; §4, §9). Outlines: Natural Earth
 * 1:10m (public domain), built by `npm run build:outline -- india`. Town coordinates: GeoNames
 * (CC BY 4.0). Seven groups built on shared clues are an Area filter only (§3). Plate codes are on
 * each card. No area codes or rivers: they fail the tests in §3 and are tips. Endings, visual cues
 * and scripts (sign lines, docs/specs/scripts.md) came in their own PRs (§10). `npm run validate:data` checks this data.
 */
export const india: Country = {
  id: 'india',
  name: 'India',
  sets: ['dep', 'city', 'nom', 'vis', 'scr'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  // Labels of scattered units sit at their box centre: Puducherry's four enclaves put it inland in
  // the middle of the peninsula, and both island territories in open sea. Moved onto Puducherry
  // town, the Andamans and Kavaratti (RESEARCH.md §4). Dadra and Nagar Haveli and Daman and Diu's long
  // name, centred on the Gulf of Khambhat between Diu and Daman, ran off the left edge on a phone:
  // moved east, over Daman and Silvassa. Arunachal Pradesh's ran off the right edge on a phone.
  departmentLabelOffsets: {
    AR: { dx: -12 },
    PY: { dx: 20, dy: 37 },
    AN: { dx: -3, dy: -46 },
    LD: { dx: -5, dy: -16 },
    DH: { dx: 45, dy: 2 },
  },
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: { zones: [], zoneByDepartement: {}, borderDepartements: [] },
  namePatterns: namePatterns as NamePattern[],
  cues: cues as Cue[],
  scripts: scripts as ScriptItem[],
  rivers: { rivers: [], towns: [] },
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
