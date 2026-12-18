import type { City, Country, Department, LatLon, Region, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyRu } from './copy.ru';
import { copyEn } from './copy.en';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import relief from './relief.json';
import outline from './outline.json';
import regions from './regions.json';
import riverCourses from './riverCourses.json';
import rivers from './rivers.json';

/*
 * Guatemala. Department outlines and most river courses: Natural Earth 1:10m (public domain),
 * built by `npm run build:outline -- guatemala`; the Dulce is stitched by hand in rivers.json
 * from Natural Earth's lake line. Town coordinates: GeoNames (CC BY 4.0). Facts, sources and
 * confidence notes: RESEARCH.md. `npm run validate:data` checks this data.
 * No phone, plate or place-name set: the numbering plan has no area codes, plates encode the
 * vehicle class and the endings do not split the country (RESEARCH.md §3, §5). The six
 * macro-regions are our own landscape grouping, an Area filter only (§4).
 */
const courses: Record<string, number[][]> = riverCourses;

export const guatemala: Country = {
  id: 'guatemala',
  name: 'Guatemala',
  sets: ['dep', 'city', 'riv'],
  departmentCodes: 'hidden',
  departmentLabelOffsets: { CM: { dx: 4, dy: -16 }, GU: { dx: 8, dy: -14 }, SA: { dy: 10 } },
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: { zones: [], zoneByDepartement: {}, borderDepartements: [] },
  namePatterns: [],
  rivers: {
    rivers: rivers.rivers.map((r) => ({
      ...r,
      course: (r.course.length ? r.course : (courses[r.name] ?? [])) as LatLon[],
    })),
    towns: rivers.towns,
  },
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
