import type { City, Country, Department, LatLon, PhoneData, Relief, TrainingMap } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyEn } from './copy.en';
import { copyRu } from './copy.ru';
import departments from './departments.json';
import locator from './locator.json';
import maps from './maps.json';
import outline from './outline.json';
import phone from './phone.json';
import relief from './relief.json';
import riverCourses from './riverCourses.json';
import rivers from './rivers.json';

/*
 * Czechia: the 13 regions (kraje) and Prague. Outlines and most river courses: Natural Earth 1:10m
 * (public domain), built by `npm run build:outline -- czechia`. Town coordinates: GeoNames (CC BY 4.0).
 * Landline codes: four zones by the first digit, each region's exact codes as local prefixes
 * (RESEARCH.md §7). No grouping, name endings or visual cues (§3, §6).
 * `npm run validate:data` checks this data.
 */
const courses: Record<string, number[][]> = riverCourses;

export const czechia: Country = {
  id: 'czechia',
  name: 'Czechia',
  sets: ['dep', 'city', 'riv', 'tel'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  // Central Bohemia surrounds Prague, so its label goes below the city; Olomouc's narrow waist is its box centre.
  departmentLabelOffsets: { ST: { dy: 34 }, OL: { dx: -2, dy: 28 } },
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  departments: departments as Department[],
  cities: cities as City[],
  phone: phone as PhoneData,
  namePatterns: [],
  rivers: {
    // rivers.json holds the heads Natural Earth lacks, so they come before its course (RESEARCH.md §5).
    rivers: rivers.rivers.map((r) => ({
      ...r,
      course: [...r.course, ...(courses[r.name] ?? [])] as LatLon[],
    })),
    towns: rivers.towns,
  },
  locator,
  maps: maps as TrainingMap[],
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
