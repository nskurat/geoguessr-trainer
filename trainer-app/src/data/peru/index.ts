import type { City, Country, Department, Landscape, LatLon, PhoneData, Region, Relief } from '../../types/geo';
import cities from './cities.json';
import { copyBe } from './copy.be';
import { copyRu } from './copy.ru';
import { copyEn } from './copy.en';
import departments from './departments.json';
import landscape from './landscape.json';
import locator from './locator.json';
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
 * only, not a study set (RESEARCH.md §6); the landscape zones are the `land` set (§9).
 */
const courses: Record<string, number[][]> = riverCourses;

/** Zone drawings (own work, MIT): Vite asset URLs, fetched only when a zone card shows one. */
const landImages: Record<string, string> = {
  costa: new URL('./land/costa.svg', import.meta.url).href,
  sierra: new URL('./land/sierra.svg', import.meta.url).href,
  selva: new URL('./land/selva.svg', import.meta.url).href,
};

export const peru: Country = {
  id: 'peru',
  name: 'Peru',
  sets: ['dep', 'city', 'tel', 'riv', 'land'],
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
  // Costa / sierra / selva (RESEARCH.md §9, docs/specs/land-plan.md).
  landscape: {
    ...landscape,
    images: landscape.images.map((i) => ({ ...i, href: landImages[i.id] })),
  } as Landscape,
  locator,
  relief: { ...relief, href: new URL('./relief.webp', import.meta.url).href } as Relief,
  copy: { en: copyEn, be: copyBe, ru: copyRu },
};
