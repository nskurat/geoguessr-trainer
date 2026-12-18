import type { City, Country, Department, LatLon, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import outline from './outline.json';
import relief from './relief.json';
import riverCourses from './riverCourses.json';
import rivers from './rivers.json';

/*
 * Slovakia: the 8 kraje. Outlines and most river courses: Natural Earth 1:10m (public domain),
 * built by `npm run build:outline -- slovakia`. Town coordinates: GeoNames (CC BY 4.0). Facts,
 * sources and confidence notes: RESEARCH.md. `npm run validate:data` checks this data.
 * No phone set yet: one kraj has codes of two zones (§4). No grouping: 8 units need none.
 */
const courses: Record<string, number[][]> = riverCourses;

export const slovakia: Country = {
  id: 'slovakia',
  name: 'Slovakia',
  sets: ['dep', 'city', 'riv'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  departmentLabelOffsets: { TA: { dx: 20, dy: 49 } },
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  departments: departments as Department[],
  cities: cities as City[],
  phone: { zones: [], zoneByDepartement: {}, borderDepartements: [] },
  namePatterns: [],
  rivers: {
    // A `course` in rivers.json is hand-drawn: the whole river, or (the Váh) the headwaters that
    // Natural Earth lacks, so it comes before Natural Earth's points.
    rivers: rivers.rivers.map((r) => ({
      ...r,
      course: [...r.course, ...(courses[r.name] ?? [])] as LatLon[],
    })),
    towns: rivers.towns,
  },
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
