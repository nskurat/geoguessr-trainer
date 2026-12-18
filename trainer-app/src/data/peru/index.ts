import type { City, Country, Cue, Department, Landscape, LatLon, PhoneData, Region, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyRu } from './copy.ru';
import { copyEn } from './copy.en';
import departments from './departments.json';
import cues from './cues.json';
import landscape from './landscape.json';
import locator from './locator.json';
import maps from './maps.json';
import relief from './relief.json';
import outline from './outline.json';
import phone from './phone.json';
import regions from './regions.json';
import riverCourses from './riverCourses.json';
import rivers from './rivers.json';

/*
 * Peru. Outlines and most river courses: Natural Earth 1:10m (public domain),
 * built by `npm run build:outline -- peru`; Callao is merged into Lima
 * Metropolitana. Facts, sources and confidence notes: RESEARCH.md.
 * `npm run validate:data` checks this data. The five macro-regions are an Area filter
 * only, not a study set (RESEARCH.md §6); the landscape zones are the `land` set (§9); visual cues inside them, with linked Commons photos, the `vis` set (§10).
 */
const courses: Record<string, number[][]> = riverCourses;

export const peru: Country = {
  id: 'peru',
  name: 'Peru',
  sets: ['dep', 'city', 'tel', 'riv', 'land', 'vis'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: phone as PhoneData,
  namePatterns: [],
  rivers: {
    // Hand-researched courses where Natural Earth has none (Urubamba, Rímac).
    rivers: rivers.rivers.map((r) => ({
      ...r,
      course: (r.course.length ? r.course : (courses[r.name] ?? [])) as LatLon[],
    })),
    towns: rivers.towns,
  },
  // Costa / sierra / selva (RESEARCH.md §9, docs/specs/landscape.md).
  landscape: landscape as Landscape,
  // Visual cues inside the zones (RESEARCH.md §10, docs/specs/visual-cues.md).
  cues: cues as Cue[],
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
