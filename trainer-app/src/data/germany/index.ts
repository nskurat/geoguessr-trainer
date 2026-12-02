import type { City, Country, Department, LatLon, NamePattern, Region, Relief, RoadCourses, RoadsFile } from '../../types/geo';
import { joinRoads } from '../../services/country/roads';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyRu } from './copy.ru';
import { copyEn } from './copy.en';
import departments from './departments.json';
import locator from './locator.json';
import relief from './relief.json';
import outline from './outline.json';
import namePatterns from './placeNames.json';
import regions from './regions.json';
import riverCourses from './riverCourses.json';
import rivers from './rivers.json';
import roads from './roads.json';
import roadCourses from './roads.osm.json';

/*
 * Germany. State outlines and river courses: Natural Earth 1:10m (public domain), built
 * by `npm run build:outline -- germany`. Town coordinates: GeoNames (CC BY 4.0). Facts,
 * sources and confidence notes: RESEARCH.md. `npm run validate:data` checks this data.
 * Roads: our own data in roads.json, the Autobahn courses from OpenStreetMap (ODbL) in
 * roads.osm.json, joined in memory only; build with `npm run build:roads -- germany`.
 * No phone set: area-code zones cut across state borders (see RESEARCH.md). The four
 * macro-regions are an Area filter only, not a study set (RESEARCH.md §4).
 */
const courses: Record<string, number[][]> = riverCourses;

export const germany: Country = {
  id: 'germany',
  name: 'Germany',
  sets: ['dep', 'city', 'riv', 'nom', 'road'],
  departmentCodes: 'hidden',
  projectionRefLat: outline.refLat,
  // Brandenburg surrounds Berlin, so its bounding-box centre falls on Berlin.
  departmentLabelOffsets: { BB: { dy: 24 } },
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: { zones: [], zoneByDepartement: {}, borderDepartements: [] },
  namePatterns: namePatterns as NamePattern[],
  rivers: {
    // A `course` in rivers.json is hand-drawn and continues Natural Earth's downstream,
    // where NE stops early (the tidal Elbe below Hamburg, the Weser below Brake, the Ems estuary).
    rivers: rivers.rivers.map((r) => ({
      ...r,
      course: [...(courses[r.name] ?? []), ...r.course] as LatLon[],
    })),
    towns: rivers.towns,
  },
  roads: joinRoads(roads as RoadsFile, roadCourses as unknown as RoadCourses),
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
