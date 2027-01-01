import { z } from 'zod';
import { MAP_ABOUT, MAP_GROUPS, META_CATEGORIES, SCRIPT_FAMILIES, type Country, type MetaCategory, type ScriptFamily } from '../../types/geo';
import { LANGS, SOURCE_LANG } from '../../types/i18n';
import { projectionFromAffine } from '../geo/projection';
import { boundsCover, reliefPlane } from '../geo/relief';
import { inScriptOf, SAMPLE_LANGS } from './scriptBlocks';
import { FLICKR_FILE } from '../trainer/photos';
import { PANO_ID } from '../trainer/streetView';

/*
 * Zod schemas mirroring `types/geo.ts`, plus `validateCountry`, which adds the
 * referential and sanity checks a schema cannot express. Used by
 * `npm run validate:data` and the schema tests, not by the app at runtime.
 */

const lat = z.number().min(-90).max(90);
const lon = z.number().min(-180).max(180);
const hue = z.number().min(0).max(360);
const nonEmpty = z.string().min(1);

export const RegionSchema = z.object({
  key: nonEmpty,
  name: nonEmpty,
  capital: nonEmpty,
  hue,
  codes: z.array(nonEmpty).min(1),
});

export const DepartmentSchema = z.object({
  code: nonEmpty,
  name: nonEmpty,
  /** Empty on the world page, whose "departments" are countries without a seat. */
  prefecture: z.string(),
  lat,
  lon,
  plate: nonEmpty.optional(),
  signName: nonEmpty.optional(),
});

export const CitySchema = z.object({
  id: nonEmpty,
  name: nonEmpty,
  code: nonEmpty,
  lat,
  lon,
  tier: z.union([z.literal(1), z.literal(2)]),
});

export const PhoneZoneSchema = z.object({
  zone: nonEmpty,
  name: nonEmpty,
  description: z.string(),
  hue,
  labelOffset: z.object({ dx: z.number().optional(), dy: z.number().optional() }).optional(),
});

export const PhoneDataSchema = z.object({
  zones: z.array(PhoneZoneSchema),
  zoneByDepartement: z.record(z.string(), z.string()),
  borderDepartements: z.array(z.string()),
  localPrefixes: z.record(z.string(), z.array(nonEmpty).min(1)).optional(),
  localPrefixJoin: z.string().optional(),
  codes: z
    .array(
      z
        .object({
          code: z.string().regex(/^\d+$/),
          town: nonEmpty.optional(),
          core: z.array(nonEmpty).min(1),
          also: z.array(nonEmpty).min(1).optional(),
        })
        .strict(),
    )
    .min(1)
    .optional(),
  codeKind: z.enum(['phone', 'postcode']).optional(),
  codeExample: z.string().includes('{code}').optional(),
});

const StudySetSchema = z.enum(['reg', 'dep', 'suc', 'city', 'riv', 'tel', 'nom', 'vis', 'scr', 'land', 'meta']);
const PluralFormsSchema = z
  .object({ zero: nonEmpty, one: nonEmpty, two: nonEmpty, few: nonEmpty, many: nonEmpty })
  .partial()
  .extend({ other: nonEmpty });
const TermSchema = z.object({ one: nonEmpty, many: nonEmpty, counted: PluralFormsSchema.optional() });

const DataTextSchema = z.object({
  phoneZones: z.record(z.string(), z.object({ name: nonEmpty.optional(), description: z.string() })).optional(),
  namePatterns: z
    .record(z.string(), z.object({ label: nonEmpty.optional(), where: z.string(), origin: z.string() }))
    .optional(),
  rivers: z.record(z.string(), z.object({ flowsInto: nonEmpty })).optional(),
  cues: z
    .record(z.string(), z.object({ name: nonEmpty, look: nonEmpty, alt: nonEmpty, anchor: nonEmpty.optional() }))
    .optional(),
  scripts: z
    .record(z.string(), z.object({ name: nonEmpty, look: nonEmpty, meanings: z.array(nonEmpty).min(1) }))
    .optional(),
  landZones: z.record(z.string(), z.object({ name: nonEmpty, cues: nonEmpty, exceptions: nonEmpty, alt: nonEmpty })).optional(),
  landExamples: z.record(z.string(), z.object({ why: nonEmpty })).optional(),
  meta: z.record(z.string(), z.object({ name: nonEmpty, look: nonEmpty, alt: nonEmpty })).optional(),
  departments: z.record(z.string(), nonEmpty).optional(),
});

/** A country's interface text in one language. */
export const CountryCopySchema = z.object({
  countryName: nonEmpty,
  area: nonEmpty.optional(),
  subtitle: nonEmpty,
  setLabels: z.partialRecord(StudySetSchema, nonEmpty),
  regionTerm: TermSchema.optional(),
  departmentTerm: TermSchema,
  seatLabel: nonEmpty,
  plateLabel: nonEmpty.optional(),
  signs: z.object({ label: nonEmpty, find: nonEmpty, name: nonEmpty }).optional(),
  successorLabel: nonEmpty.optional(),
  successorTerm: TermSchema.optional(),
  codeLabel: nonEmpty.optional(),
  allAreas: nonEmpty,
  tips: z.partialRecord(StudySetSchema, nonEmpty),
  phoneHint: z.string(),
  credits: nonEmpty,
  data: DataTextSchema.optional(),
});

/** Country-level settings and interface text. */
export const CountryMetaSchema = z.object({
  id: z.string().regex(/^[a-z-]+$/),
  name: nonEmpty,
  sets: z.array(StudySetSchema).min(1),
  departmentCodes: z.enum(['shown', 'hidden']),
  signLang: nonEmpty.optional(),
  departmentLabelOffsets: z
    .record(z.string(), z.object({ dx: z.number().optional(), dy: z.number().optional() }))
    .optional(),
  projectionRefLat: lat,
  outline: z.object({
    viewBox: z.string().regex(/^-?[\d.]+[ ,]-?[\d.]+[ ,][\d.]+[ ,][\d.]+$/),
    locations: z.array(z.object({ id: nonEmpty, name: z.string(), path: nonEmpty })).min(1),
    affine: z.array(z.array(z.number()).length(3)).length(2).optional(),
    background: nonEmpty.optional(),
    pins: z.record(z.string(), z.tuple([z.number(), z.number()])).optional(),
  }),
  /** Every supported language is required: a missing one fails as `copy.<lang>`. */
  copy: z.object(Object.fromEntries(LANGS.map((lang) => [lang, CountryCopySchema]))),
});

export const NameTownSchema = z.object({
  id: nonEmpty,
  name: nonEmpty,
  lat,
  lon,
  extra: z.boolean(),
});

export const NamePatternSchema = z.object({
  id: nonEmpty,
  label: nonEmpty,
  where: z.string(),
  origin: z.string(),
  codes: z.array(nonEmpty),
  towns: z.array(NameTownSchema),
});

export const LatLonSchema = z.tuple([lat, lon]);

export const RiverSchema = z.object({
  id: nonEmpty,
  name: nonEmpty,
  lengthKm: z.number().positive(),
  lengthIsTotal: z.boolean().optional(),
  flowsInto: nonEmpty,
  course: z.array(LatLonSchema).min(2),
  towns: z.array(nonEmpty),
});

export const RiverTownSchema = z.object({
  id: nonEmpty,
  name: nonEmpty,
  lat,
  lon,
});

export const RiverDataSchema = z.object({
  rivers: z.array(RiverSchema),
  towns: z.array(RiverTownSchema),
});

/**
 * Licences allowed for a linked photo (docs/licensing.md "Linked photos"): CC BY, BY-SA, BY-NC and BY-NC-SA,
 * never ND. A ported CC licence keeps Commons' jurisdiction suffix ("CC BY 3.0 au"); 4.0 has no ports.
 */
export const PHOTO_LICENCE = /^(CC0|Public domain|Attribution|CC BY(-NC)?(-SA)?( 4\.0|( 1\.0| 2\.0| 2\.5| 3\.0)( [a-z]{2})?)?)$/;

export const CuePhotoSchema = z
  .object({
    file: z
      .string()
      .min(1)
      .refine(
        (f) => FLICKR_FILE.test(f) || !/^File:|^https?:|^flickr:|\//.test(f),
        'file is a Commons file title (without "File:" or a URL) or "flickr:<server>/<id>_<secret>"',
      ),
    /** Flickr only (docs/specs/photo-sources.md). */
    page: z.string().regex(/^https:\/\/www\.flickr\.com\/photos\/[^/]+\/\d+\/$/).optional(),
    author: nonEmpty,
    licence: z.string().regex(PHOTO_LICENCE, 'licence must be CC0, Public domain, Attribution, CC BY, CC BY-SA, CC BY-NC or CC BY-NC-SA'),
    licenceUrl: z.url().optional(),
    diagram: z.boolean().optional(),
  })
  .strict()
  .refine((p) => !p.licence.startsWith('CC BY') || !!p.licenceUrl, 'a CC BY licence needs licenceUrl')
  .refine((p) => FLICKR_FILE.test(p.file) === !!p.page, 'a Flickr photo needs its page, and only a Flickr photo has one')
  .refine(
    (p) => !p.page || p.page.endsWith(`/${FLICKR_FILE.exec(p.file)?.[1].split('/')[1].split('_')[0]}/`),
    'a Flickr page must be the page of the same photo id',
  );

/** A Street View link (docs/specs/street-view-links.md); ranges as Google's Maps URLs allow. */
export const StreetViewSpotSchema = z
  .object({
    pano: z.string().regex(PANO_ID, "pano is the 22-character id of one of Google's own panoramas, not a user's photo sphere"),
    lat,
    lon,
    heading: z.number().min(0).lt(360),
    pitch: z.number().min(-90).max(90),
    fov: z.number().min(10).max(100),
  })
  .strict();

export const CueSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    category: z.enum(['landscape', 'plants', 'houses', 'roofs', 'roadside']),
    name: nonEmpty,
    look: nonEmpty,
    alt: nonEmpty,
    core: z.array(nonEmpty).min(1),
    also: z.array(nonEmpty),
    anchor: z.object({ name: nonEmpty, lat, lon }).strict().optional(),
    confidence: z.enum(['H', 'M']),
    photos: z.array(CuePhotoSchema).max(2),
    streetView: StreetViewSpotSchema.optional(),
  })
  .strict()
  .refine((c) => c.photos.length > 0 || !!c.streetView, { path: ['photos'], message: 'a cue needs a photo or a streetView spot' })
  .refine((c) => c.photos.length > 0 || c.confidence === 'M', {
    path: ['confidence'],
    message: 'a cue without a photo is Learn-only (M)',
  });

/** `data/world/meta.json`: the `meta` set (docs/specs/country-meta.md §6): a cue without an anchor. */
export const MetaItemSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    category: z.enum(META_CATEGORIES as [MetaCategory, ...MetaCategory[]]),
    name: nonEmpty,
    look: nonEmpty,
    alt: nonEmpty,
    core: z.array(nonEmpty).min(1),
    also: z.array(nonEmpty),
    confidence: z.enum(['H', 'M']),
    photos: z.array(CuePhotoSchema).max(3),
    streetView: StreetViewSpotSchema.optional(),
  })
  .strict()
  .refine((c) => c.photos.length > 0 || !!c.streetView, { path: ['photos'], message: 'an item needs a photo or a streetView spot' })
  .refine((c) => c.photos.length > 0 || c.confidence === 'M', {
    path: ['confidence'],
    message: 'an item without a photo is Learn-only (M)',
  });

/** `data/<country>/scripts.json`: the Scripts set (docs/specs/scripts.md §4). */
export const ScriptSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    family: z.enum(SCRIPT_FAMILIES as [ScriptFamily, ...ScriptFamily[]]),
    name: nonEmpty,
    look: nonEmpty,
    core: z.array(nonEmpty).min(1),
    also: z.array(nonEmpty),
    confidence: z.enum(['H', 'M']),
    samples: z
      .array(
        z
          .object({
            text: nonEmpty,
            lang: z.enum(SAMPLE_LANGS as [string, ...string[]]),
            translit: nonEmpty,
            meaning: nonEmpty,
            dir: z.literal('rtl').optional(),
          })
          .strict(),
      )
      .min(2)
      .max(3),
  })
  .strict();

/** `data/<country>/locator.json`: the picker's locator map (`npm run build:locator`). */
export const LocatorSchema = z
  .object({
    source: nonEmpty,
    area: nonEmpty,
    viewBox: z.string().regex(/^0 0 \d+ \d+$/),
    neighbours: z.string().regex(/^M[\d\sMLZ-]+$/),
    country: z.string().regex(/^M[\d\sMLZ-]+$/),
  })
  .strict();

/** `data/<country>/relief.json` plus the image URL (`npm run build:relief`). */
export const ReliefSchema = z
  .object({
    href: nonEmpty,
    source: nonEmpty,
    refLat: lat,
    bounds: z
      .tuple([z.number(), z.number(), z.number(), z.number()])
      .refine(([u0, v0, u1, v1]) => u0 < u1 && v0 < v1, 'bounds must be [u0, v0, u1, v1] with u0 < u1 and v0 < v1'),
    size: z.tuple([z.number().int().positive(), z.number().int().positive()]),
    flat: z.number().positive(),
    gamma: z.number().positive(),
  })
  .strict();

/**
 * Relief checks beyond the schema: baked at the country's reference latitude, and covering
 * the map (the outline's corners when it has an affine, otherwise every city).
 */
function reliefErrors(country: Country): string[] {
  const relief = country.relief;
  if (!relief) return [];
  const refLat = country.projectionRefLat;
  if (relief.refLat !== refLat) return [`relief.refLat ${relief.refLat} differs from projectionRefLat ${refLat} (rebuild: npm run build:relief)`];
  const { affine, viewBox } = country.outline;
  let points: [number, number][];
  if (affine) {
    const [, , w, h] = viewBox.split(/[ ,]+/).map(Number);
    const proj = projectionFromAffine(affine, refLat);
    points = [proj.unproject(0, 0), proj.unproject(w, 0), proj.unproject(0, h), proj.unproject(w, h)].map(([la, lo]) =>
      reliefPlane(la, lo, refLat),
    );
  } else points = country.cities.map((c) => reliefPlane(c.lat, c.lon, refLat));
  return boundsCover(relief.bounds, points) ? [] : ['relief.bounds do not cover the map (rebuild: npm run build:relief)'];
}

const landId = z.string().regex(/^[a-z][a-z0-9-]*$/);
const EvidenceSchema = z.object({
  url: z.string().regex(/^https:\/\/\S+$/, 'must be an https URL'),
  checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'must be an ISO date'),
  note: nonEmpty.optional(),
});
const RingSchema = z
  .array(LatLonSchema)
  .min(4)
  .refine((r) => r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1], 'ring is not closed');

export const LandZoneSchema = z.object({
  id: landId,
  name: nonEmpty,
  cues: nonEmpty,
  exceptions: nonEmpty,
  hue,
  pattern: z.enum(['dots', 'peaks', 'hatch']),
  polygons: z.array(z.array(RingSchema).min(1)).min(1),
  labelAt: LatLonSchema,
  alt: nonEmpty,
  photos: z.array(CuePhotoSchema).min(1).max(2),
  confidence: z.enum(['high', 'medium', 'low']),
  evidence: z.array(EvidenceSchema).min(2),
});

export const LandExampleSchema = z.object({
  id: landId,
  name: nonEmpty,
  lat,
  lon,
  zone: nonEmpty,
  why: nonEmpty,
  evidence: z.array(EvidenceSchema).min(2),
});

export const LandscapeSchema = z.object({
  zones: z.array(LandZoneSchema).min(1),
  examples: z.array(LandExampleSchema),
});

/** Even-odd point-in-polygon over every ring of every polygon (holes subtract); rings are [lat, lon]. */
function insideZone(polygons: [number, number][][][], pLat: number, pLon: number): boolean {
  let inside = false;
  for (const polygon of polygons)
    for (const ring of polygon)
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [aLat, aLon] = ring[i];
        const [bLat, bLon] = ring[j];
        if (aLat > pLat !== bLat > pLat && pLon < ((bLon - aLon) * (pLat - aLat)) / (bLat - aLat) + aLon)
          inside = !inside;
      }
  return inside;
}

/** Landscape checks beyond the schema: references, geometry and copy for the `land` set. */
function landscapeErrors(country: Country): string[] {
  const errors: string[] = [];
  const land = country.landscape;
  const offered = country.sets.includes('land');
  if (offered && !land) errors.push('set land is offered but the country has no landscape');
  if (!offered && land) errors.push('landscape is set but sets does not include land');
  if (!land) return errors;
  const parsed = LandscapeSchema.safeParse(land);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) errors.push(`landscape.${issue.path.join('.')}: ${issue.message}`);
    return errors;
  }
  for (const d of duplicates(land.zones, (z) => z.id)) errors.push(`duplicate landscape zone id "${d}"`);
  for (const d of duplicates(land.examples, (e) => e.id)) errors.push(`duplicate landscape example id "${d}"`);
  const zoneIds = new Set(land.zones.map((z) => z.id));
  for (const z of land.zones) {
    if (!insideZone(z.polygons, z.labelAt[0], z.labelAt[1])) errors.push(`landscape zone ${z.id}: labelAt is outside its zone`);
  }
  for (const e of land.examples) {
    if (!zoneIds.has(e.zone)) {
      errors.push(`landscape example ${e.id} has unknown zone ${e.zone}`);
      continue;
    }
    const inZones = land.zones.filter((z) => insideZone(z.polygons, e.lat, e.lon)).map((z) => z.id);
    if (!inZones.includes(e.zone)) errors.push(`landscape example ${e.id} is outside its zone ${e.zone}`);
    else if (inZones.length > 1) errors.push(`landscape example ${e.id} is in several zones: ${inZones.join(', ')}`);
  }
  for (const lang of LANGS) {
    const copy = country.copy[lang];
    // setLabels.land and tips.land are checked with every offered set.
    if (lang === SOURCE_LANG) continue;
    const data = copy.data ?? {};
    for (const z of land.zones)
      if (!data.landZones?.[z.id]) errors.push(`landscape zone ${z.id} has no ${lang} text in copy.${lang}.data.landZones`);
    for (const e of land.examples)
      if (!data.landExamples?.[e.id])
        errors.push(`landscape example ${e.id} has no ${lang} text in copy.${lang}.data.landExamples`);
  }
  return errors;
}

export interface ValidationResult {
  errors: string[];
  warnings: string[];
}

/** Items of `list` whose `key` occurs more than once. */
function duplicates<T>(list: T[], key: (item: T) => string): string[] {
  const seen = new Set<string>();
  const dup = new Set<string>();
  for (const item of list) {
    const k = key(item);
    if (seen.has(k)) dup.add(k);
    seen.add(k);
  }
  return [...dup];
}

/**
 * Every non-source language must translate the English text of every phone zone, name
 * pattern and river (`copy.<lang>.data`), and may not translate ids that do not exist.
 */
function dataTextErrors(country: Country): string[] {
  const errors: string[] = [];
  const parts = [
    ['phoneZones', 'phone zone', country.phone.zones.map((z) => z.zone)],
    ['namePatterns', 'name pattern', country.namePatterns.map((p) => p.id)],
    ['rivers', 'river', country.rivers.rivers.map((r) => r.id)],
    ['cues', 'cue', (country.cues ?? []).map((c) => c.id)],
    ['scripts', 'script', (country.scripts ?? []).map((c) => c.id)],
    ['meta', 'meta item', (country.meta ?? []).map((c) => c.id)],
  ] as const;
  for (const lang of LANGS) {
    const text = country.copy[lang].data ?? {};
    for (const [part, label, ids] of parts) {
      const given = text[part] ?? {};
      if (lang !== SOURCE_LANG)
        for (const id of ids)
          if (!given[id]) errors.push(`${label} ${id} has no ${lang} text in copy.${lang}.data.${part}`);
      for (const id of Object.keys(given))
        if (!(ids as readonly string[]).includes(id))
          errors.push(`copy.${lang}.data.${part} translates unknown ${label} ${id}`);
    }
  }
  return errors;
}

/** A codes-only set: no zones beside it, every unit has a code, and a unit is not both "core" and "also" (docs/specs/codes-only.md). */
function exactCodeErrors({ phone, departments }: Country): string[] {
  if (!phone.codes) return [];
  const errors: string[] = [];
  if (phone.zones.length || Object.keys(phone.zoneByDepartement).length || phone.localPrefixes)
    errors.push('phone has both codes and zones: give one or the other');
  const known = new Set(departments.map((d) => d.code));
  const seen = new Set<string>();
  const covered = new Set<string>();
  for (const { code, core, also = [] } of phone.codes) {
    if (seen.has(code)) errors.push(`code ${code} is listed twice`);
    seen.add(code);
    const units = [...core, ...also];
    if (new Set(units).size !== units.length) errors.push(`code ${code} lists a department twice`);
    for (const d of units) if (!known.has(d)) errors.push(`code ${code} has unknown department ${d}`);
    for (const d of core) covered.add(d);
  }
  for (const d of departments) if (!covered.has(d.code)) errors.push(`department ${d.code} (${d.name}) has no code`);
  return errors;
}

/** Checks a country's data: schema shape first, then references between its parts. */
/** A linked GeoGuessr map (docs/specs/training-maps.md). */
export const TrainingMapSchema = z
  .object({
    id: z.string().regex(/^([0-9a-f]{24}|[a-z-]+)$/),
    name: nonEmpty,
    by: nonEmpty.optional(),
    size: z.string().regex(/^\d+[KM]?\+?$/),
    group: z.enum(MAP_GROUPS),
    about: z.enum(MAP_ABOUT),
    learnable: z.boolean().optional(),
  })
  .strict();
const MAX_MAPS = 9;

export function validateCountry(country: Country): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const check = (label: string, schema: z.ZodType, items: unknown[]) => {
    items.forEach((item, i) => {
      const result = schema.safeParse(item);
      if (result.success) return;
      for (const issue of result.error.issues) {
        errors.push(`${label}[${i}]${issue.path.length ? '.' + issue.path.join('.') : ''}: ${issue.message}`);
      }
    });
  };
  check('country', CountryMetaSchema, [country]);
  const regions = country.regions ?? [];
  check('regions', RegionSchema, regions);
  const successors = country.successors ?? [];
  check('successors', RegionSchema, successors);
  check('departments', DepartmentSchema, country.departments);
  check('cities', CitySchema, country.cities);
  check('phone', PhoneDataSchema, [country.phone]);
  check('namePatterns', NamePatternSchema, country.namePatterns);
  check('rivers', RiverSchema, country.rivers.rivers);
  check('riverTowns', RiverTownSchema, country.rivers.towns);
  if (country.locator) check('locator', LocatorSchema, [country.locator]);
  if (country.relief) check('relief', ReliefSchema, [country.relief]);
  const cues = country.cues ?? [];
  check('cues', CueSchema, cues);
  const scripts = country.scripts ?? [];
  check('scripts', ScriptSchema, scripts);
  const meta = country.meta ?? [];
  check('meta', MetaItemSchema, meta);
  check('maps', TrainingMapSchema, country.maps);
  // Everything below indexes into the data, so stop here if its shape is wrong.
  if (errors.length) return { errors, warnings };

  errors.push(...reliefErrors(country));
  errors.push(...landscapeErrors(country));

  // Unique ids / codes / keys.
  const unique = (label: string, list: string[]) => {
    for (const d of duplicates(list, (x) => x)) errors.push(`duplicate ${label} "${d}"`);
  };
  unique(
    'map',
    country.maps.map((m) => m.id),
  );
  if (!country.maps.some((m) => m.about === 'official')) errors.push('maps: the official map is missing');
  if (country.maps.length > MAX_MAPS) errors.push(`maps: ${country.maps.length}, at most ${MAX_MAPS}`);
  unique(
    'region key',
    regions.map((r) => r.key),
  );
  unique(
    'successor key',
    successors.map((r) => r.key),
  );
  unique(
    'department code',
    country.departments.map((d) => d.code),
  );
  unique(
    'city id',
    country.cities.map((c) => c.id),
  );
  unique(
    'phone zone',
    country.phone.zones.map((z) => z.zone),
  );
  unique(
    'name pattern id',
    country.namePatterns.map((p) => p.id),
  );
  unique(
    'name town id',
    country.namePatterns.flatMap((p) => p.towns.map((t) => t.id)),
  );
  unique(
    'river id',
    country.rivers.rivers.map((r) => r.id),
  );
  unique(
    'river town id',
    country.rivers.towns.map((t) => t.id),
  );
  unique(
    'cue id',
    cues.map((c) => c.id),
  );
  unique(
    'script id',
    scripts.map((c) => c.id),
  );
  unique(
    'meta id',
    meta.map((c) => c.id),
  );

  // Regions and successors are optional, but when present each partitions the departments.
  const departmentCodes = new Set(country.departments.map((d) => d.code));
  const partition = (what: string, groups: { key: string; codes: string[] }[]) => {
    const groupsOf: Record<string, string[]> = {};
    for (const r of groups) {
      for (const code of r.codes) {
        if (!departmentCodes.has(code)) errors.push(`${what} ${r.key} lists unknown department ${code}`);
        (groupsOf[code] ??= []).push(r.key);
      }
    }
    if (groups.length)
      for (const d of country.departments) {
        const keys = groupsOf[d.code] ?? [];
        if (keys.length === 0) errors.push(`department ${d.code} (${d.name}) is in no ${what}`);
        else if (keys.length > 1)
          errors.push(`department ${d.code} (${d.name}) is in several ${what}s: ${keys.join(', ')}`);
      }
  };
  partition('region', regions);
  partition('successor', successors);
  if (country.regions && !regions.length) errors.push('regions is empty: omit it when the country has no regions');
  if (country.successors && !successors.length)
    errors.push('successors is empty: omit it when the country has no successors');
  // Item ids share one namespace (`nameOf` looks up regions first).
  for (const r of successors) {
    if (departmentCodes.has(r.key)) errors.push(`successor key ${r.key} is also a department code`);
    if (regions.some((g) => g.key === r.key)) errors.push(`successor key ${r.key} is also a region key`);
  }
  for (const lang of LANGS) {
    const term = country.copy[lang].regionTerm;
    if (regions.length && !term) errors.push(`copy.${lang}.regionTerm is required when the country has regions`);
    if (!regions.length && term) errors.push(`copy.${lang}.regionTerm is set but the country has no regions`);
  }
  for (const key of Object.keys(country.regionLabelOffsets ?? {}))
    if (!regions.some((r) => r.key === key)) errors.push(`regionLabelOffsets names unknown region ${key}`);

  // The locator map's accessible name needs the area in every language.
  for (const lang of LANGS) {
    const area = country.copy[lang].area;
    if (country.locator && !area) errors.push(`copy.${lang}.area is required when the country has a locator`);
    if (!country.locator && area) errors.push(`copy.${lang}.area is set but the country has no locator`);
  }
  if (country.locator && country.copy[SOURCE_LANG].area !== country.locator.area)
    errors.push(`copy.${SOURCE_LANG}.area "${country.copy[SOURCE_LANG].area}" differs from locator.json area "${country.locator.area}"`);

  // Phone zones: every department needs one only when the phone set is offered.
  const zones = new Set(country.phone.zones.map((z) => z.zone));
  errors.push(...exactCodeErrors(country));
  for (const d of country.departments) {
    const zone = country.phone.zoneByDepartement[d.code];
    if (!zone) {
      if (country.sets.includes('tel') && !country.phone.codes) errors.push(`department ${d.code} (${d.name}) has no phone zone`);
    } else if (!zones.has(zone)) errors.push(`department ${d.code} has unknown phone zone ${zone}`);
  }
  for (const code of Object.keys(country.phone.zoneByDepartement)) {
    if (!departmentCodes.has(code)) errors.push(`phone zone given for unknown department ${code}`);
  }
  // Exact area codes (docs/specs/area-codes.md) are built from these: no stray keys.
  for (const code of Object.keys(country.phone.localPrefixes ?? {})) {
    if (!departmentCodes.has(code)) errors.push(`local prefixes given for unknown department ${code}`);
  }
  for (const code of country.phone.borderDepartements) {
    if (!departmentCodes.has(code)) errors.push(`border department ${code} does not exist`);
  }

  // Cities and name patterns.
  for (const c of country.cities) {
    if (!departmentCodes.has(c.code)) errors.push(`city ${c.name} has unknown department ${c.code}`);
  }
  for (const p of country.namePatterns) {
    for (const code of p.codes) {
      if (!departmentCodes.has(code)) errors.push(`pattern ${p.label} has unknown department ${code}`);
    }
    if (p.towns.length === 0) warnings.push(`pattern ${p.label} has no towns`);
  }

  // Visual cues: known departments, core and also disjoint.
  for (const c of cues) {
    for (const code of [...c.core, ...c.also])
      if (!departmentCodes.has(code)) errors.push(`cue ${c.id} has unknown department ${code}`);
    for (const code of c.also) if (c.core.includes(code)) errors.push(`cue ${c.id} lists ${code} in both core and also`);
  }
  // Meta items: known departments, core and also disjoint.
  for (const c of meta) {
    for (const code of [...c.core, ...c.also])
      if (!departmentCodes.has(code)) errors.push(`meta item ${c.id} has unknown department ${code}`);
    for (const code of c.also) if (c.core.includes(code)) errors.push(`meta item ${c.id} lists ${code} in both core and also`);
  }
  if (country.sets.includes('meta')) {
    if (meta.filter((c) => c.confidence === 'H').length < 4)
      warnings.push('set meta has fewer than 4 H items: Practice will have little to ask');
    for (const d of country.departments) {
      const listed = meta.filter((c) => c.confidence === 'H' && c.core.includes(d.code) && c.photos.length > 0).length;
      if (listed < 2) warnings.push(`${d.code}: little listed yet`);
    }
  }
  // Scripts: known departments, core and also disjoint, every line in its item's script.
  for (const c of scripts) {
    for (const code of [...c.core, ...c.also])
      if (!departmentCodes.has(code)) errors.push(`script ${c.id} has unknown department ${code}`);
    for (const code of c.also) if (c.core.includes(code)) errors.push(`script ${c.id} lists ${code} in both core and also`);
    c.samples.forEach((s, i) => {
      if (!inScriptOf(s.lang, s.text)) errors.push(`script ${c.id} sample ${i + 1} is not written in the script of ${s.lang}`);
    });
    for (const lang of LANGS) {
      const tr = country.copy[lang].data?.scripts?.[c.id];
      if (tr && tr.meanings.length !== c.samples.length)
        errors.push(`copy.${lang}.data.scripts.${c.id} has ${tr.meanings.length} meanings for ${c.samples.length} samples`);
    }
  }
  if (country.sets.includes('scr') && scripts.filter((c) => c.confidence === 'H').length < 4)
    warnings.push('set scr has fewer than 4 H items: Practice will have little to ask');
  if (country.sets.includes('vis') && cues.filter((c) => c.confidence === 'H').length < 4)
    warnings.push('set vis has fewer than 4 H cues: Practice will have little to ask');

  // Rivers.
  const riverTownIds = new Set(country.rivers.towns.map((t) => t.id));
  const usedTowns = new Set<string>();
  for (const r of country.rivers.rivers) {
    for (const t of r.towns) {
      if (!riverTownIds.has(t)) errors.push(`river ${r.name} has unknown town ${t}`);
      usedTowns.add(t);
    }
  }
  for (const t of country.rivers.towns) {
    if (!usedTowns.has(t.id)) warnings.push(`river town ${t.name} (${t.id}) is on no river`);
  }

  // Every offered set needs its label, tip and data; codes in local prefixes must exist.
  if (new Set(country.sets).size !== country.sets.length) errors.push('sets has duplicates');
  const setData: Record<string, number> = {
    reg: regions.length,
    dep: country.departments.length,
    suc: successors.length,
    city: country.cities.length,
    riv: country.rivers.rivers.length,
    tel: country.phone.zones.length || (country.phone.codes?.length ?? 0),
    nom: country.namePatterns.length,
    vis: cues.length,
    scr: scripts.length,
    meta: meta.length,
    land: country.landscape?.zones.length ?? 0,
  };
  for (const set of country.sets) {
    for (const lang of LANGS) {
      if (!country.copy[lang].setLabels[set]) errors.push(`set ${set} has no label in copy.${lang}.setLabels`);
      if (!country.copy[lang].tips[set]) errors.push(`set ${set} has no tip in copy.${lang}.tips`);
    }
    if (!setData[set]) errors.push(`set ${set} is offered but has no data`);
  }
  if (meta.length && !country.sets.includes('meta')) errors.push('meta data is given but sets does not include meta');
  errors.push(...dataTextErrors(country));
  for (const lang of LANGS) {
    for (const code of Object.keys(country.copy[lang].data?.departments ?? {}))
      if (!departmentCodes.has(code)) errors.push(`copy.${lang}.data.departments translates unknown department ${code}`);
    if (lang !== SOURCE_LANG && country.sets.includes('meta'))
      for (const d of country.departments)
        if (!country.copy[lang].data?.departments?.[d.code])
          errors.push(`department ${d.code} has no ${lang} name in copy.${lang}.data.departments`);
  }
  for (const code of Object.keys(country.phone.localPrefixes ?? {})) {
    if (!departmentCodes.has(code)) errors.push(`local prefixes given for unknown department ${code}`);
  }
  // Sign names (docs/specs/sign-names.md): all or none, distinct, in the one Unicode form they are compared in.
  const signNames = new Map<string, string>();
  for (const d of country.departments) {
    if (!!d.signName !== !!country.signLang)
      errors.push(`department ${d.code}: signName must be set exactly when the country has signLang`);
    if (!d.signName) continue;
    if (d.signName !== d.signName.normalize('NFC')) errors.push(`department ${d.code}: signName is not in Unicode NFC`);
    const same = signNames.get(d.signName.normalize('NFC'));
    if (same) errors.push(`departments ${same} and ${d.code} have the same signName`);
    signNames.set(d.signName.normalize('NFC'), d.code);
  }
  for (const lang of LANGS) {
    if (!!country.copy[lang].signs !== !!country.signLang)
      errors.push(`copy.${lang}.signs must be set exactly when the country has signLang`);
    if (country.copy[lang].plateLabel && !country.departments.some((d) => d.plate))
      warnings.push(`copy.${lang}.plateLabel is set but no department has a plate`);
    if (!!country.copy[lang].plateLabel !== !!country.copy[SOURCE_LANG].plateLabel)
      errors.push(`copy.${lang}.plateLabel must be set exactly when copy.${SOURCE_LANG}.plateLabel is`);
    for (const key of ['successorLabel', 'successorTerm'] as const) {
      if (successors.length && !country.copy[lang][key])
        errors.push(`copy.${lang}.${key} is required when the country has successors`);
      if (!successors.length && country.copy[lang][key])
        errors.push(`copy.${lang}.${key} is set but the country has no successors`);
    }
  }

  // The outline against the data (compared upper-cased: outline ids may differ in case).
  const outlineIds = new Set(country.outline.locations.map((l) => l.id.toUpperCase()));
  const dataCodes = new Set(country.departments.map((d) => d.code.toUpperCase()));
  for (const d of country.departments) {
    if (!outlineIds.has(d.code.toUpperCase()))
      warnings.push(`department ${d.code} (${d.name}) is not in the outline`);
  }
  for (const id of outlineIds) {
    if (!dataCodes.has(id)) warnings.push(`outline area ${id} has no department data`);
  }

  return { errors, warnings };
}
