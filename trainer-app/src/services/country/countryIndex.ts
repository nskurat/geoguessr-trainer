import type {
  City,
  Country,
  Cue,
  CountryCopy,
  Department,
  LandExample,
  LandZone,
  NamePattern,
  NameTown,
  PhoneZone,
  Region,
  River,
  RiverTown,
} from '../../types/geo';
import { SOURCE_LANG, type Lang } from '../../types/i18n';

export interface IndexedDepartment extends Department {
  /** Key of the region it belongs to; undefined when the country has no regions. */
  region?: string;
}
export interface IndexedCity extends City {
  region?: string;
}
export interface IndexedNameTown extends NameTown {
  /** Id of its pattern. */
  pattern: string;
}
export interface IndexedRiverTown extends RiverTown {
  /** Ids of the rivers it is on. */
  rivers: string[];
}

/**
 * A country's data in one interface language, with lookups and back-references. Built at
 * start-up and again when the language changes; ids are the same in every language.
 */
export interface CountryIndex {
  country: Country;
  lang: Lang;
  /** The country's interface text in `lang`. */
  copy: CountryCopy;
  /** Empty when the country has no top-level grouping. */
  regions: Region[];
  regionByKey: Record<string, Region>;
  /** The units after a reform (`Country.successors`); empty without. */
  successors: Region[];
  successorByKey: Record<string, Region>;
  /** Department code → key of its successor. */
  successorOf: Record<string, string>;
  departments: IndexedDepartment[];
  departmentByCode: Record<string, IndexedDepartment>;
  cities: IndexedCity[];
  cityById: Record<string, IndexedCity>;
  phoneZones: PhoneZone[];
  phoneZoneById: Record<string, PhoneZone>;
  /** Department code → landline prefix. */
  zoneOfDepartment: Record<string, string>;
  departmentsInZone: Record<string, string[]>;
  /**
   * Exact area codes as printed on signs ("47", "0214", "05 55"), per department; a department with
   * no local prefix has its zone. Empty when the country has no local prefixes (docs/specs/area-codes.md).
   */
  codesOfDepartment: Record<string, string[]>;
  /** Exact area code → the departments that use it (two or more for a shared code), in code order. */
  departmentsOfCode: Record<string, string[]>;
  /** Codes-only sets: code → the departments that use it only at the edge (docs/specs/codes-only.md). */
  alsoOfCode: Record<string, string[]>;
  borderDepartments: string[];
  namePatterns: NamePattern[];
  patternById: Record<string, NamePattern>;
  nameTowns: IndexedNameTown[];
  nameTownById: Record<string, IndexedNameTown>;
  rivers: River[];
  riverById: Record<string, River>;
  riverTowns: IndexedRiverTown[];
  riverTownById: Record<string, IndexedRiverTown>;
  /** Visual cues, localized; empty without. */
  cues: Cue[];
  cueById: Record<string, Cue>;
  /** The Scripts set's items as cues (samples, no photos), localized; empty without. */
  scripts: Cue[];
  /** The Country meta set's items as cues, localized; empty without. */
  meta: Cue[];
  /** The `land` set's zones and example places; empty without `Country.landscape`. */
  landZones: LandZone[];
  landZoneById: Record<string, LandZone>;
  landExamples: LandExample[];
  landExampleById: Record<string, LandExample>;
}

const byKey = <T>(items: T[], key: (item: T) => string): Record<string, T> =>
  Object.fromEntries(items.map((item) => [key(item), item]));

/**
 * The data's English text (phone zones, name patterns, rivers) replaced by `lang`'s
 * translations from the country's copy. Items without a translation keep the data's text.
 */
export function localizeData(
  country: Country,
  lang: Lang,
): {
  zones: PhoneZone[];
  namePatterns: NamePattern[];
  rivers: River[];
  cues: Cue[];
  scripts: Cue[];
  meta: Cue[];
  landZones: LandZone[];
  landExamples: LandExample[];
} {
  const text = country.copy[lang].data ?? {};
  return {
    zones: country.phone.zones.map((z) => {
      const tr = text.phoneZones?.[z.zone];
      return tr ? { ...z, name: tr.name ?? z.name, description: tr.description } : z;
    }),
    namePatterns: country.namePatterns.map((p) => {
      const tr = text.namePatterns?.[p.id];
      return tr ? { ...p, label: tr.label ?? p.label, where: tr.where, origin: tr.origin } : p;
    }),
    rivers: country.rivers.rivers.map((r) => {
      const tr = text.rivers?.[r.id];
      return tr ? { ...r, flowsInto: tr.flowsInto } : r;
    }),
    cues: (country.cues ?? []).map((c) => {
      const tr = text.cues?.[c.id];
      if (!tr) return c;
      const anchor = c.anchor && tr.anchor ? { ...c.anchor, name: tr.anchor } : c.anchor;
      return { ...c, name: tr.name, look: tr.look, alt: tr.alt, ...(anchor ? { anchor } : {}) };
    }),
    scripts: (country.scripts ?? []).map((c) => {
      const tr = text.scripts?.[c.id];
      const samples = c.samples.map((s, i) => (tr?.meanings[i] ? { ...s, meaning: tr.meanings[i] } : s));
      // The cue code paths serve the set: the family is the chip group, the alt the first meaning.
      return {
        id: c.id,
        category: c.family,
        name: tr?.name ?? c.name,
        look: tr?.look ?? c.look,
        alt: samples[0].meaning,
        core: c.core,
        also: c.also,
        confidence: c.confidence,
        photos: [],
        samples,
      };
    }),
    meta: (country.meta ?? []).map((m) => {
      const tr = text.meta?.[m.id];
      return tr ? { ...m, name: tr.name, look: tr.look, alt: tr.alt } : m;
    }),
    landZones: (country.landscape?.zones ?? []).map((z) => {
      const tr = text.landZones?.[z.id];
      return tr ? { ...z, name: tr.name, cues: tr.cues, exceptions: tr.exceptions, alt: tr.alt } : z;
    }),
    landExamples: (country.landscape?.examples ?? []).map((e) => {
      const tr = text.landExamples?.[e.id];
      return tr ? { ...e, why: tr.why } : e;
    }),
  };
}

/**
 * Builds the lookups for `lang` (default English). Throws if the data references
 * something that does not exist.
 */
export function indexCountry(country: Country, lang: Lang = SOURCE_LANG): CountryIndex {
  const { zones, namePatterns, rivers, cues, scripts, meta, landZones, landExamples } = localizeData(country, lang);
  const regions = country.regions ?? [];
  const regionOf: Record<string, string> = {};
  for (const r of regions) for (const code of r.codes) regionOf[code] = r.key;
  const successors = country.successors ?? [];
  const successorOf: Record<string, string> = {};
  for (const r of successors) for (const code of r.codes) successorOf[code] = r.key;

  const names = country.copy[lang].data?.departments ?? {};
  const departments = country.departments.map((d): IndexedDepartment => {
    const named = names[d.code] ? { ...d, name: names[d.code] } : { ...d };
    if (!regions.length) return named;
    const region = regionOf[d.code];
    if (!region) throw new Error(`${country.id}: department ${d.code} is in no region`);
    return { ...named, region };
  });
  const departmentByCode = byKey(departments, (d) => d.code);

  const cities = country.cities.map((c) => {
    const d = departmentByCode[c.code];
    if (!d) throw new Error(`${country.id}: city ${c.name} has unknown department ${c.code}`);
    return d.region ? { ...c, region: d.region } : { ...c };
  });

  const zoneOfDepartment = country.phone.zoneByDepartement;
  const departmentsInZone = Object.fromEntries(
    zones.map((z) => [
      z.zone,
      Object.keys(zoneOfDepartment).filter((c) => zoneOfDepartment[c] === z.zone),
    ]),
  );

  const local = country.phone.localPrefixes;
  const join = country.phone.localPrefixJoin ?? ' ';
  const codesOfDepartment: Record<string, string[]> = {};
  const departmentsOfCode: Record<string, string[]> = {};
  if (local) {
    for (const d of departments) {
      const zone = zoneOfDepartment[d.code];
      if (!zone) continue;
      const ps = local[d.code] ?? [];
      codesOfDepartment[d.code] = ps.length ? ps.map((p) => zone + join + p) : [zone];
    }
    for (const [d, cs] of Object.entries(codesOfDepartment)) for (const c of cs) (departmentsOfCode[c] ??= []).push(d);
  }
  for (const c of country.phone.codes ?? []) {
    departmentsOfCode[c.code] = c.core;
    for (const d of c.core) (codesOfDepartment[d] ??= []).push(c.code);
  }
  const alsoOfCode = Object.fromEntries((country.phone.codes ?? []).map((c) => [c.code, c.also ?? []]));
  const codeOrder = Object.keys(departmentsOfCode).sort();

  const nameTowns = namePatterns.flatMap((p) => p.towns.map((t) => ({ ...t, pattern: p.id })));

  const riverTowns = country.rivers.towns.map((t) => ({
    ...t,
    rivers: rivers.filter((r) => r.towns.includes(t.id)).map((r) => r.id),
  }));
  const riverTownById = byKey(riverTowns, (t) => t.id);
  for (const r of rivers)
    for (const t of r.towns)
      if (!riverTownById[t]) throw new Error(`${country.id}: river ${r.name} has unknown town ${t}`);

  return {
    country,
    lang,
    copy: country.copy[lang],
    regions,
    regionByKey: byKey(regions, (r) => r.key),
    successors,
    successorByKey: byKey(successors, (r) => r.key),
    successorOf,
    departments,
    departmentByCode,
    cities,
    cityById: byKey(cities, (c) => c.id),
    phoneZones: zones,
    phoneZoneById: byKey(zones, (z) => z.zone),
    zoneOfDepartment,
    departmentsInZone,
    codesOfDepartment,
    departmentsOfCode: Object.fromEntries(codeOrder.map((c) => [c, departmentsOfCode[c]])),
    alsoOfCode,
    borderDepartments: country.phone.borderDepartements,
    namePatterns,
    patternById: byKey(namePatterns, (p) => p.id),
    nameTowns,
    nameTownById: byKey(nameTowns, (t) => t.id),
    rivers,
    riverById: byKey(rivers, (r) => r.id),
    riverTowns,
    riverTownById,
    cues,
    cueById: byKey(cues, (c) => c.id),
    scripts,
    meta,
    landZones,
    landZoneById: byKey(landZones, (z) => z.id),
    landExamples,
    landExampleById: byKey(landExamples, (e) => e.id),
  };
}

const views = new WeakMap<CountryIndex, CountryIndex>();
const scriptViews = new WeakMap<CountryIndex, CountryIndex>();
const metaViews = new WeakMap<CountryIndex, CountryIndex>();

/**
 * The index with the scripts as its cues, for the `scr` set (docs/specs/scripts.md §10): the `vis`
 * code paths (list, card, map fills, questions) serve it, and a cue with `samples` shows sign text
 * where a visual cue shows photos. Memoized per index.
 */
export function scriptView(ix: CountryIndex): CountryIndex {
  const cached = scriptViews.get(ix);
  if (cached) return cached;
  const view: CountryIndex = { ...ix, cues: ix.scripts, cueById: byKey(ix.scripts, (c) => c.id) };
  scriptViews.set(ix, view);
  return view;
}

/** The index with the Country meta items as its cues, for the `meta` set (docs/specs/country-meta.md §6). Memoized per index. */
export function metaView(ix: CountryIndex): CountryIndex {
  const cached = metaViews.get(ix);
  if (cached) return cached;
  const view: CountryIndex = { ...ix, cues: ix.meta, cueById: byKey(ix.meta, (c) => c.id) };
  metaViews.set(ix, view);
  return view;
}

/**
 * The index with the successors as its regions, for the `suc` set: the departments and cities
 * are grouped by their unit after the reform, and the region term is the successor term, so the
 * `reg` code paths (map groups, borders, labels, card, questions) serve it unchanged. The Area
 * filter and the settings keep the real index. Memoized per index.
 */
export function successorView(ix: CountryIndex): CountryIndex {
  const cached = views.get(ix);
  if (cached) return cached;
  const departments = ix.departments.map((d) => ({ ...d, region: ix.successorOf[d.code] }));
  const departmentByCode = byKey(departments, (d) => d.code);
  const cities = ix.cities.map((c) => ({ ...c, region: ix.successorOf[c.code] }));
  const view: CountryIndex = {
    ...ix,
    copy: { ...ix.copy, regionTerm: ix.copy.successorTerm, successorLabel: undefined },
    regions: ix.successors,
    regionByKey: ix.successorByKey,
    departments,
    departmentByCode,
    cities,
    cityById: byKey(cities, (c) => c.id),
  };
  views.set(ix, view);
  return view;
}
