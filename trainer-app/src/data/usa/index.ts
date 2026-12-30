import type { City, Country, Cue, Department, LatLon, Region, Relief, TrainingMap } from '../../types/geo';
import areaCodes from './areaCodes.json';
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
import riverCourses from './riverCourses.json';
import rivers from './rivers.json';

/*
 * United States: 48 states and the District of Columbia, two-letter codes shown as signs show them; Alaska and
 * Hawaii are not drawn (RESEARCH.md §4). Outlines: Natural Earth admin-1 with the Great Lakes cut out (public
 * domain), built by `npm run build:outline -- usa`. Town coordinates: GeoNames (CC BY 4.0). The eight BEA
 * regions are an Area filter only (§3). Area codes: the 281 in service by the end of 2009, exact codes without zones (§5).
 * Rivers: the 14 that draw state borders (§5a). Visual cues: 21, with linked Commons photos (§6).
 * `npm run validate:data` checks this data.
 */
const courses: Record<string, number[][]> = riverCourses;

export const usa: Country = {
  id: 'usa',
  name: 'United States',
  sets: ['dep', 'city', 'riv', 'tel', 'vis'],
  departmentCodes: 'shown',
  // Box centres in the sea (Florida) and on Lake Michigan.
  departmentLabelOffsets: { FL: { dx: 27, dy: 6 }, MI: { dx: 22, dy: 22 } },
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  regions: regions as Region[],
  departments: departments as Department[],
  cities: cities as City[],
  phone: { zones: [], zoneByDepartement: {}, borderDepartements: [], codes: areaCodes, codeKind: 'phone' },
  namePatterns: [],
  rivers: {
    // A `course` in rivers.json is hand-drawn: the tidal end that Natural Earth lacks, so it comes after its points.
    rivers: rivers.rivers.map((r) => ({ ...r, course: [...(courses[r.name] ?? []), ...r.course] as LatLon[] })),
    towns: rivers.towns,
  },
  cues: cues as Cue[],
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
