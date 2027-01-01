import type { Lang, PluralForms } from './i18n';
import type { StudySet } from './trainer';

/**
 * Country-agnostic geography types. A country is described entirely by data
 * (see `data/<country>/index.ts`); the trainer code never names a country.
 */

/** A [latitude, longitude] pair in degrees. */
export type LatLon = [number, number];

/** A point in map (SVG viewBox) units. */
export type Point = [number, number];

/**
 * Top-level area (région in France). Optional per country: only where it is an official
 * level players meet or carries real Street View signals, never just to chunk a list.
 */
export interface Region {
  key: string;
  name: string;
  capital: string;
  /** Hue (0–360) of the region's fill in learn mode. */
  hue: number;
  /** Codes of the departments it contains. */
  codes: string[];
}

/** Second-level administrative area (département in France), identified by its code. */
export interface Department {
  code: string;
  name: string;
  /** Administrative seat. */
  prefecture: string;
  lat: number;
  lon: number;
  /** Text for the card, labelled by `copy.plateLabel`: what its plates show (France), its name in Thai with a road prefix (Thailand). */
  plate?: string;
  /** Its name as signs write it, in `Country.signLang` (NFC): on the card, asked by "Sign → map" (docs/specs/sign-names.md). */
  signName?: string;
}

export interface City {
  id: string;
  name: string;
  /** Code of the department it is in. */
  code: string;
  lat: number;
  lon: number;
  /** 1 = major city, always labelled; 2 = labelled when zoomed in or filtered to a region. */
  tier: 1 | 2;
}

export interface PhoneZone {
  /** Landline prefix, e.g. "04". */
  zone: string;
  name: string;
  description: string;
  /** Hue (0–360) of the zone's fill in learn mode. */
  hue: number;
  /** Nudge, in map units, for a zone whose weighted centre falls in another zone (a ring around it). */
  labelOffset?: { dx?: number; dy?: number };
}

/** One code of a codes-only set (docs/specs/codes-only.md). */
export interface ExactCode {
  /** As on signs, leading zero included: "201", "041". */
  code: string;
  /** The town the code is named after or run from; never translated. */
  town?: string;
  /** Departments where it is a right answer; never empty. */
  core: string[];
  /** Departments that use it only at the edge: a tap there costs no try. Disjoint from `core`. */
  also?: string[];
}

export interface PhoneData {
  /** Empty when the country has `codes` instead. */
  zones: PhoneZone[];
  /** Department code → landline prefix. */
  zoneByDepartement: Record<string, string>;
  /** Departments on or near a zone border, drilled by the "Near zone borders" filter. Empty hides the filter. */
  borderDepartements: string[];
  /**
   * Finer local prefixes per department (France: the two digits after 0Z). Shown as small
   * labels in learn mode and in the info card; never quizzed.
   */
  localPrefixes?: Record<string, string[]>;
  /** Text between the zone and a local prefix when printed together; default ' ' (France "01 40"), '' for "0214". */
  localPrefixJoin?: string;
  /**
   * Codes-only set: exact codes and no zones, for countries where a department has codes with different
   * first digits (docs/specs/codes-only.md). Excludes `zones` and `localPrefixes`.
   */
  codes?: ExactCode[];
  /** What `codes` are, for the wording; default 'phone'. */
  codeKind?: 'phone' | 'postcode';
  /** Where the code stands on a sign, `{code}` marking it ("P.O. Box 123-{code}00"); shown under the question. */
  codeExample?: string;
}

export interface NameTown {
  id: string;
  name: string;
  lat: number;
  lon: number;
  /** Practice only: not listed as an example in learn mode, so the pattern is learnt rather than the list. */
  extra: boolean;
}

/** A place-name ending or prefix typical of an area. */
export interface NamePattern {
  id: string;
  label: string;
  where: string;
  origin: string;
  /** Departments where the pattern is common. */
  codes: string[];
  towns: NameTown[];
}

export interface River {
  id: string;
  name: string;
  lengthKm: number;
  /**
   * Set only for rivers that extend beyond this country: their `lengthKm` is the whole river,
   * and the info card says so ("in total, not just in …"). Leave unset for domestic rivers.
   */
  lengthIsTotal?: boolean;
  flowsInto: string;
  /** Waypoints from source to mouth. */
  course: LatLon[];
  /** Ids of towns on it (`RiverData.towns`), source to mouth. */
  towns: string[];
}

export interface RiverTown {
  id: string;
  name: string;
  lat: number;
  lon: number;
}

export interface RiverData {
  rivers: River[];
  /** Shared between rivers: a confluence town appears once and is listed by each river. */
  towns: RiverTown[];
}

/** What a visual cue shows (`data/<country>/cues.json`, docs/specs/visual-cues.md). */
/** `roadside`: furniture that differs by unit (poles, sign posts), never country-wide. */
export type CueCategory = 'landscape' | 'plants' | 'houses' | 'roofs' | 'roadside';
export const CUE_CATEGORIES: readonly CueCategory[] = ['landscape', 'plants', 'houses', 'roofs', 'roadside'];

/** A photo on Wikimedia Commons, linked (never bundled) and credited beside the image. */
export interface CuePhoto {
  /** Commons file title, without "File:"; or a Flickr photo, "flickr:<server>/<id>_<secret>"
   *  (docs/specs/photo-sources.md). */
  file: string;
  /** Flickr only: the photo page, https://www.flickr.com/photos/<owner>/<id>/. */
  page?: string;
  author: string;
  /** Short licence name as on Commons: "CC BY-SA 4.0", "CC0", "Public domain", "Attribution". */
  licence: string;
  /** Absent for public domain. */
  licenceUrl?: string;
  /** An official sign diagram (spec §9.1), captioned "Sign design". */
  diagram?: boolean;
}

/**
 * A Google Street View panorama where a cue shows clearly: Learn only, Google's own frame on
 * request or a link, never a stored image (docs/specs/street-view-links.md).
 */
export interface StreetViewSpot {
  /** Google's own panorama id; `lat` and `lon` are the fallback when Google retires it. */
  pano: string;
  lat: number;
  lon: number;
  /** Compass direction of the camera, 0–359. */
  heading: number;
  /** Up (positive) or down from the horizon, in degrees. */
  pitch: number;
  /** Field of view in degrees: smaller is closer. */
  fov: number;
}

/** A regional visual cue (a roof style, a crop, a landscape) and where it is seen. */
export interface Cue {
  /** Stable: progress is stored as `vis|<id>`. */
  id: string;
  category: CueCategory | ScriptFamily | MetaCategory;
  name: string;
  /** What to look for, in one or two sentences. */
  look: string;
  /** A neutral description of the photos that never names the place. */
  alt: string;
  /** Departments where the cue is typical. */
  core: string[];
  /** Departments where it is seen too; disjoint from `core`. */
  also: string[];
  /** A very local cue: the place it is around, drawn as a ring. */
  anchor?: { name: string; lat: number; lon: number };
  /** H cues are drilled; M cues are Learn-only. */
  confidence: 'H' | 'M';
  /** May be empty only for a cue with `streetView`, which is then Learn-only (M). */
  photos: CuePhoto[];
  /** Where to see it on Google Street View; linked from the Learn card only. */
  streetView?: StreetViewSpot;
  /** Scripts set only: the sign lines shown instead of photos (docs/specs/scripts.md). */
  samples?: ScriptSample[];
}

/** Categories of the world page's Country meta set (docs/specs/country-meta.md §2). */
export type MetaCategory = 'bollards' | 'poles' | 'signs' | 'markings' | 'barriers';
export const META_CATEGORIES: readonly MetaCategory[] = ['bollards', 'poles', 'signs', 'markings', 'barriers'];

/** A roadside design that recognises a country (`data/world/meta.json`); the `Cue` shape without `anchor`. */
export interface MetaItem {
  id: string;
  category: MetaCategory;
  name: string;
  look: string;
  alt: string;
  core: string[];
  also: string[];
  confidence: 'H' | 'M';
  /** May be empty only for an item with `streetView`, which is then Learn-only (M). */
  photos: CuePhoto[];
  /** Where to see it on Google Street View; linked from the Learn card only. */
  streetView?: StreetViewSpot;
}

/** Chip groups of the Scripts set, in this order. */
export type ScriptFamily = 'northBar' | 'northNoBar' | 'south' | 'east' | 'other';
export const SCRIPT_FAMILIES: readonly ScriptFamily[] = ['northBar', 'northNoBar', 'south', 'east', 'other'];

/** One sign line in a script (`data/<country>/scripts.json`). */
export interface ScriptSample {
  /** The line in its script; a generic sign phrase that never names a place. */
  text: string;
  /** BCP 47 tag, for fonts and screen readers ("pa", "mni-Mtei"). */
  lang: string;
  /** Simplified Latin transliteration. */
  translit: string;
  /** English meaning; translated in `copy.<lang>.ts`. */
  meaning: string;
  dir?: 'rtl';
}

/** A script (or a script used for one language) and where it is written on signs. */
export interface ScriptItem {
  /** Stable: progress is stored as `scr|<id>`. */
  id: string;
  family: ScriptFamily;
  name: string;
  /** What to look for, in one or two sentences. */
  look: string;
  core: string[];
  also: string[];
  /** H items are drilled; M items are Learn-only. */
  confidence: 'H' | 'M';
  samples: ScriptSample[];
}

/** SVG outlines of the departments, as published by the @svg-maps packages. */
export interface MapOutline {
  viewBox: string;
  locations: { id: string; name: string; path: string }[];
  /**
   * When the outline was generated with the trainer's own projection
   * (`scripts/build-outline.ts`), the exact affine from `mercatorPlane(lat, lon, refLat)`
   * to SVG units, as [[a, b, c], [d, e, f]]. Without it the projection is fitted from anchors.
   */
  affine?: number[][];
  /** Land drawn muted under the units, never hit (the world page's other countries). */
  background?: string;
  /** A pin per unit, by code, in viewBox units: keeps small units findable and focusable. */
  pins?: Record<string, [number, number]>;
}

/** A term in its singular and plural forms, e.g. Département / Départements. */
export interface Term {
  one: string;
  many: string;
  /**
   * Lower-case forms after a number ("13 départements"), by plural category. Needed where
   * the noun's form depends on the number (Belarusian: 1 рэгіён, 2 рэгіёны, 5 рэгіёнаў);
   * without it `many` is lower-cased.
   */
  counted?: PluralForms;
}

/**
 * Translations of the English text inside a country's data files (phone zones, name
 * patterns, rivers), keyed by id. Place names inside them stay as in the data. Required
 * for every item in each non-source language (`npm run validate:data` checks it).
 */
export interface DataText {
  /** By zone. `name` defaults to the data's (Peru's zones are named after regions). */
  phoneZones?: Record<string, { name?: string; description: string }>;
  /** By pattern id. `label` defaults to the data's (only notes like "(Basque)" need one). */
  namePatterns?: Record<string, { label?: string; where: string; origin: string }>;
  /** By river id. */
  rivers?: Record<string, { flowsInto: string }>;
  /** By cue id. `anchor` translates the anchor place's name where it has an exonym. */
  cues?: Record<string, { name: string; look: string; alt: string; anchor?: string }>;
  /** The Scripts set: name, look and one meaning per sample, in order. */
  scripts?: Record<string, { name: string; look: string; meanings: string[] }>;
  /** By landscape zone id (`Landscape`). */
  landZones?: Record<string, { name: string; cues: string; exceptions: string; alt: string }>;
  /** By landscape example id. */
  landExamples?: Record<string, { why: string }>;
  /** By meta item id. */
  meta?: Record<string, { name: string; look: string; alt: string }>;
  /** Department names that are exonyms (the world page's countries), by code. */
  departments?: Record<string, string>;
}

/** A source behind a landscape fact. `checked` is an ISO date. */
export interface Evidence { url: string; checked: string; note?: string }

/** One landscape zone (Peru: costa / sierra / selva). Borders are deliberately approximate. */
export interface LandZone {
  id: string;                    // /^[a-z][a-z0-9-]*$/
  /** English text; translations in `DataText.landZones`. */
  name: string;
  cues: string;                  // one paragraph: what you see from the road
  exceptions: string;            // one paragraph: where it looks otherwise
  /** Hue (0-360) of the overlay. */
  hue: number;
  /** Second, non-colour channel of the overlay. */
  pattern: 'dots' | 'peaks' | 'hatch';
  /** polygons -> rings -> [lat, lon]; first ring outer, the rest holes; rings closed. */
  polygons: LatLon[][][];
  /** Where the zone's name is drawn. */
  labelAt: LatLon;
  /** English neutral description of the photos; translations in `DataText.landZones`. */
  alt: string;
  /** One or two linked Commons photos, shown like a visual cue's. */
  photos: CuePhoto[];
  confidence: 'high' | 'medium' | 'low';
  evidence: Evidence[];          // >= 2
}

/** A curated place for "Which zone?": well inside one zone, away from its borders. */
export interface LandExample {
  id: string;                    // /^[a-z][a-z0-9-]*$/
  /** Place name (never translated), shown after the answer. */
  name: string;
  lat: number;
  lon: number;
  zone: string;                  // LandZone.id
  /** English; translations in `DataText.landExamples`. One sentence: why it is this zone. */
  why: string;
  evidence: Evidence[];          // >= 2
}

export interface Landscape { zones: LandZone[]; examples: LandExample[] }

/**
 * The picker's locator map (`locator.json`, `npm run build:locator`): the country in a fixed
 * frame of its continent, as two path strings in `viewBox` units. English `area` names the frame.
 */
export interface Locator {
  source: string;
  area: string;
  viewBox: string;
  neighbours: string;
  country: string;
}

/**
 * The relief layer (`relief.json` + `relief.webp`, `npm run build:relief`): a greyscale
 * hillshade, white where flat, baked in the relief plane of `services/geo/relief.ts` and
 * placed with the country's affine. Learn-only; the map's Relief button shows it.
 */
export interface Relief {
  /** URL of `relief.webp` (Vite asset; fetched only when the layer is shown). */
  href: string;
  source: string;
  /** Must equal the country's `projectionRefLat`: the plane the image was baked in. */
  refLat: number;
  /** [u0, v0, u1, v1]: the image's box in the relief plane. */
  bounds: [number, number, number, number];
  /** Image size in pixels. */
  size: [number, number];
  /** Shading curve used (`reliefShade`), recorded for review. */
  flat: number;
  gamma: number;
}

/** Interface text that depends on the country, in one language. */
export interface CountryCopy {
  /** The country's name in this language (exonym), for the title and picker. */
  countryName: string;
  /** The area the locator map shows ("Europe"), in this language; required exactly when the country has a locator. */
  area?: string;
  /** One sentence under the title. */
  subtitle: string;
  /** Button label and heading of each enabled study set. */
  setLabels: Partial<Record<StudySet, string>>;
  /** Top-level areas (régions in France); required exactly when the country has regions. */
  regionTerm?: Term;
  /** Second-level areas (départements in France). */
  departmentTerm: Term;
  /** Label of a department's administrative seat, e.g. "Prefecture" or "Capital". */
  seatLabel: string;
  /** Label before `Department.plate`, e.g. "Plates end in". */
  plateLabel?: string;
  /** Sign names (`Country.signLang`): the label before one, and the two questions that ask them. */
  signs?: { label: string; find: string; name: string };
  /** Label before a department's unit in `Country.successors` on its card, e.g. "Since July 2025, part of". */
  successorLabel?: string;
  /** The units after the reform ("Province (since 2025)"); required exactly when the country has successors. */
  successorTerm?: Term;
  /** Under a department code asked by number; defaults to "<Term> number" (`sub.codeNumber`). */
  codeLabel?: string;
  /** Label of the "whole country" option of the Area filter (the only scope without regions). */
  allAreas: string;
  /** "How to use it" card text per study set. */
  tips: Partial<Record<StudySet, string>>;
  /** Shown under the phone-zone legend. */
  phoneHint: string;
  /** Footer credits, as trusted HTML authored in the country's data module. */
  credits: string;
  /** Translations of the data files' English text; omitted in the source language. */
  data?: DataText;
}

/** What a training map is good for, the line under its name (`maps.about.*` in i18n). */
export const MAP_ABOUT = [
  'official', 'even', 'picked', 'perUnit', 'coverage', 'junctions', 'rural',
  'guide', 'mixed', 'first', 'next', 'regions', 'advanced', 'latinAmerica', 'lookAlike',
  'areaCodes', 'areaCodesAll', 'rivers', 'architecture', 'poles', 'politicalLogos', 'districts', 'abbreviations',
  'provinces', 'provincesOldNew', 'kabupaten', 'taxis', 'landscape', 'plates', 'roads', 'languages', 'northeast',
  'vegetation', 'counties', 'postcodes', 'districtNames',
] as const;
export const MAP_GROUPS = ['whole', 'clues', 'topic'] as const;

/** A GeoGuessr map to train the country on, linked from the header's popup (docs/specs/training-maps.md). */
export interface TrainingMap {
  /** The id in `geoguessr.com/maps/<id>`. */
  id: string;
  /** The map's own name, never translated. */
  name: string;
  /** The author's nickname; omitted when the account is gone. */
  by?: string;
  /** How many places it has, as GeoGuessr writes it: "238", "100K+". */
  size: string;
  group: (typeof MAP_GROUPS)[number];
  about: (typeof MAP_ABOUT)[number];
  /** In the LearnableMeta catalogue: its script shows a note after each guess. */
  learnable?: boolean;
}

export interface Country {
  id: string;
  /** English name, for tooling output; the interface uses `copy[lang].countryName`. */
  name: string;
  /** Study sets offered for this country, in display order: only those worth drilling for it. */
  sets: StudySet[];
  /** Whether department codes mean something to players (France's numbers do; Peru's do not). */
  departmentCodes: 'shown' | 'hidden';
  /** BCP 47 tag of `Department.signName` ("bn"); set exactly when every department has one, and then `dep` asks them. */
  signLang?: string;
  /** Latitude at which the projection is undistorted, roughly the country's middle. */
  projectionRefLat: number;
  /** Nudges, in map units, for region labels whose area-weighted centre sits badly. */
  regionLabelOffsets?: Record<string, { dx?: number; dy?: number }>;
  /**
   * Nudges, in map units, for department labels whose bounding-box centre sits badly, e.g. a
   * department that surrounds another (Brandenburg around Berlin).
   */
  departmentLabelOffsets?: Record<string, { dx?: number; dy?: number }>;
  outline: MapOutline;
  /**
   * Top-level grouping, partitioning the departments; omitted when the country has none
   * (no `reg` set, no Area filter). Offered as a study set only when `sets` includes `reg`;
   * otherwise it is an Area filter only.
   */
  regions?: Region[];
  /**
   * The units after a later reform, each a whole set of departments (Vietnam: the 34 provinces
   * since 2025, as Google Maps draws them). Named on department cards; a study set when `sets`
   * includes `suc` (docs/specs/successors.md).
   */
  successors?: Region[];
  departments: Department[];
  cities: City[];
  phone: PhoneData;
  namePatterns: NamePattern[];
  rivers: RiverData;
  /** Regional visual cues; a study set when `sets` includes `vis` (docs/specs/visual-cues.md). */
  cues?: Cue[];
  /** The `meta` set's items; required exactly when `sets` includes `meta`. */
  meta?: MetaItem[];
  /** The `scr` set's data; required exactly when `sets` includes `scr`. */
  scripts?: ScriptItem[];
  /** The locator map beside the country picker. */
  locator?: Locator;
  /** The Learn map's relief layer; without it the Relief button is hidden. */
  relief?: Relief;
  /** The `land` set's data; required exactly when `sets` includes `land`. */
  landscape?: Landscape;
  /** GeoGuessr maps to play, in display order within each group (docs/specs/training-maps.md). */
  maps: TrainingMap[];
  /** Interface text per language (`data/<country>/copy.<lang>.ts`); every language is required. */
  copy: Record<Lang, CountryCopy>;
}

/**
 * The home page's world map (`data/world.json`, built by `npm run build:world`): the
 * sphere's outline (the sea), all other land as one path, and each trainer country's path
 * with its pin point, in the viewBox's units.
 */
export interface WorldMapData {
  viewBox: string;
  sphere: string;
  land: string;
  countries: Record<string, { d: string; x: number; y: number }>;
}
