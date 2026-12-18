import type { City, Country, Cue, Department, LatLon, PhoneData, Relief, TrainingMap } from '../../types/geo';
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
import relief from './relief.json';
import riverCourses from './riverCourses.json';
import rivers from './rivers.json';

/*
 * Australia: the six states and two mainland territories (RESEARCH.md §3). Outlines and river
 * courses: Natural Earth 1:10m (public domain), built by `npm run build:outline -- australia`;
 * Jervis Bay Territory is merged into New South Wales, Lord Howe and Macquarie islands are left
 * off (§4). Town coordinates: GeoNames (CC BY 4.0). Area codes: four zones of whole states, with
 * the first subscriber digit on each card (§5). No grouping, so no Area filter (§3). Visual cues
 * (`cues.json`, §10): state roadside furniture, landscape, sugar cane and houses, with linked photos.
 * `npm run validate:data` checks this data.
 */
const courses: Record<string, number[][]> = riverCourses;

export const australia: Country = {
  id: 'australia',
  name: 'Australia',
  sets: ['dep', 'city', 'riv', 'tel', 'vis'],
  departmentCodes: 'shown',
  projectionRefLat: outline.refLat,
  outline: { viewBox: outline.viewBox, locations: outline.locations, affine: outline.affine },
  departments: departments as Department[],
  cities: cities as City[],
  phone: phone as PhoneData,
  namePatterns: [],
  rivers: {
    // A `course` in rivers.json is hand-drawn and continues Natural Earth's downstream, where NE
    // stops early (the lower Murrumbidgee, the Derwent estuary below New Norfolk).
    rivers: rivers.rivers.map((r) => ({
      ...r,
      course: [...(courses[r.name] ?? []), ...r.course] as LatLon[],
    })),
    towns: rivers.towns,
  },
  cues: cues as Cue[],
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  maps: maps as TrainingMap[],
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
