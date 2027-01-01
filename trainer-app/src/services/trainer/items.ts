/*
 * Study items of the trainer and how they are named, by study set.
 *
 * Item ids, by study set:
 *   reg  region key ("BRE")        dep  department code ("29")
 *   suc  successor key ("vn-dong-thap"); department codes for "old on new map" questions
 *   city "c<n>"                     riv  river "r<n>"; river towns "t<n>"
 *   nom  pattern "p<n>"; towns "n<n>"
 *   vis  cue id ("java-tile-roofs")
 *   land zone "g:<zone>" (Learn, answer choices); find-the-zone question "g:<zone>#<n>" (n 0..2);
 *        example place "x:<example>"
 *   tel  "Z<zone>_<copy>" for find-the-zone questions (each zone asked 3 times),
 *        "z<zone>" for zone answer choices, department codes otherwise; exact codes
 *        (docs/specs/area-codes.md): "k:<code>" for a code ("k:47", asked or offered),
 *        "q:<department>" for a department asked for its code; a codes-only set
 *        (docs/specs/codes-only.md) has only these two.
 */
import { t } from '../../i18n';
import { en, type MessageKey } from '../../i18n/en';
import { META_CATEGORIES, type Cue, type MetaCategory, type NamePattern } from '../../types/geo';
import type { QuestionKind, StudySet } from '../../types/trainer';
import type { CountryIndex } from '../country/countryIndex';
import { exampleIdOf, zoneIdOf } from './landscape';
import { isMiss } from '../practice/scoring';
import type { Settings } from '../practice/settings';
import type { Outcome } from '../../types/trainer';

/** How a department is named: by code, by name, both ("full"), or the set's default (''). */
export type NameStyle = 'num' | 'name' | 'full' | '';

/** Heading of a study set, from the country's copy. */
export const setLabel = (ix: CountryIndex, set: StudySet) => ix.copy.setLabels[set] ?? set;

/**
 * Label of a question-type button: a set-specific one (`kind.tel.find`) or the default (`kind.find`);
 * `exact`: the set's second pair: exact codes ("Code → map"), districts' sign names ("Sign → map").
 */
export function kindLabel(set: StudySet, kind: QuestionKind, exact = false): string {
  if (exact && set === 'tel') return t(kind === 'name' ? 'kind.tel.codeName' : 'kind.tel.codeFind');
  if (exact && set === 'dep') return t(kind === 'name' ? 'kind.scr.name' : 'kind.scr.find');
  const specific = `kind.${set}.${kind}`;
  return t((specific in en ? specific : `kind.${kind}`) as MessageKey);
}

/** Regions and successors: the set's units are groups of departments (`successorView` for `suc`). */
export const isGroupSet = (set: StudySet) => set === 'reg' || set === 'suc';

/** "Old on new map": a department named, tapped on the map of the successors (kind `town` of `suc`). */
export const oldOnNew = (s: Pick<Settings, 'set' | 'mode' | 'kind'>) =>
  s.set === 'suc' && s.mode === 'practice' && s.kind === 'town';

/** Whether the answers and highlights are groups of departments, not departments. */
export const groupAnswers = (s: Pick<Settings, 'set' | 'mode' | 'kind'>) => isGroupSet(s.set) && !oldOnNew(s);

/** Phone zones, place-name patterns and visual cues: questions are about areas made of departments. */
/** Visual cues and scripts: zone sets whose items are cues (photos or sign lines). */
export const isCueSet = (set: StudySet) => set === 'vis' || set === 'scr' || set === 'meta';

/** The world page's Country meta set. */
export const isMetaSet = (set: StudySet) => set === 'meta';
export const isZoneSet = (set: StudySet) => set === 'tel' || set === 'nom' || isCueSet(set);

/** The landscape-zone set: zones `g:<id>` and example places `x:<id>`. */
export const isLandSet = (set: StudySet) => set === 'land';

/** Questions scored by distance: place a city, place a river town. */
export const isDistanceQuestion = (s: Pick<Settings, 'set' | 'kind'>) =>
  (s.set === 'city' && s.kind === 'find') || (s.set === 'riv' && s.kind === 'town');

/** Whether department codes are meaningful to players and shown (France's numbers). */
export const codesShown = (ix: CountryIndex) => ix.country.departmentCodes === 'shown';

/** "département", "region": the second-level term inside a sentence. */
export const depTerm = (ix: CountryIndex) => ix.copy.departmentTerm.one.toLowerCase();

/** Find-the-zone question ids are "Z<zone>_<copy>". */
export function zoneOfQuestion(ix: CountryIndex, u: string): string | undefined {
  const zone = /^Z(.+)_\d+$/.exec(u)?.[1];
  return zone && ix.phoneZoneById[zone] ? zone : undefined;
}

/** Zone answer choices are "z<zone>". */
export const zoneOfChoice = (ix: CountryIndex, u: string): string | undefined =>
  u.startsWith('z') && ix.phoneZoneById[u.slice(1)] ? u.slice(1) : undefined;

/** Finer local prefixes of a department (France: the two digits after 0Z); shown, never quizzed. */
export const localPrefixes = (ix: CountryIndex, code: string) => ix.country.phone.localPrefixes?.[code] ?? [];

/** A zone and one local prefix as printed together: "01 40" (France), "0214" (Vietnam). */
export const localCode = (ix: CountryIndex, zone: string, p: string) =>
  zone + (ix.country.phone.localPrefixJoin ?? ' ') + p;

/** Whether the country's `tel` set is exact codes without zones (docs/specs/codes-only.md). */
export const codesOnly = (ix: CountryIndex) => !!ix.country.phone.codes;

/** Whether those codes are postcodes, for the wording. */
export const postcodes = (ix: CountryIndex) => codesOnly(ix) && ix.country.phone.codeKind === 'postcode';

/** Codes a department uses only at the edge, in code order. */
export const alsoCodesOf = (ix: CountryIndex, code: string): string[] =>
  Object.keys(ix.departmentsOfCode).filter((c) => ix.alsoOfCode[c]?.includes(code));

/** A code with its town, where the data names one: "201 · Nakuru". */
export function codeWithTown(ix: CountryIndex, code: string): string {
  const town = ix.country.phone.codes?.find((c) => c.code === code)?.town;
  return town ? `${code} · ${town}` : code;
}

/** The codes with a main department in the Area filter's region (all of them without one). */
export const codesInScope = (ix: CountryIndex, scope: string): string[] =>
  Object.keys(ix.departmentsOfCode).filter(
    (c) => scope === 'all' || ix.departmentsOfCode[c].some((d) => ix.departmentByCode[d].region === scope),
  );

/** Codes in rows by the first digit that differs between them (Kenya "2…", Slovakia "03…"), rows and codes ascending. */
export function codeRows(ix: CountryIndex, scope = 'all'): string[][] {
  const codes = codesInScope(ix, scope).sort();
  let n = 0;
  while (codes.every((c) => c.length > n && c[n] === codes[0][n]) && codes.length > 1) n++;
  const rows = new Map<string, string[]>();
  for (const c of codes) rows.set(c.slice(0, n + 1), [...(rows.get(c.slice(0, n + 1)) ?? []), c]);
  return [...rows.values()];
}

/** Whether the country has exact area codes to drill (local prefixes, or a codes-only set). */
export const hasExactCodes = (ix: CountryIndex) => Object.keys(ix.departmentsOfCode).length > 0;

/** Area codes practised by exact code ("47" → Santa Catarina, and back) rather than by zone. */
export const exactQuiz = (ix: CountryIndex, s: Pick<Settings, 'set' | 'mode' | 'exact'>) =>
  s.set === 'tel' && s.mode === 'practice' && (codesOnly(ix) || (s.exact && hasExactCodes(ix)));

/** Whether the country's departments have a name as signs write it, to read and to quiz (docs/specs/sign-names.md). */
export const hasSignNames = (ix: CountryIndex) => !!ix.country.signLang;

/** "Sign → map" and "Map → sign": the department set asked by sign names. */
export const signQuiz = (ix: CountryIndex, s: Pick<Settings, 'set' | 'mode' | 'exact'>) =>
  s.set === 'dep' && s.mode === 'practice' && s.exact && hasSignNames(ix);

/** A department in both scripts: "Kushtia · কুষ্টিয়া"; any other item by its name. */
export function nameWithSign(ix: CountryIndex, u: string): string {
  const sign = ix.departmentByCode[u]?.signName;
  return nameOf(ix, u, 'full') + (sign ? ' · ' + sign : '');
}

/** The code of an exact-code item ("k:47" → "47"). */
export const codeOfItem = (u: string): string | undefined => (u.startsWith('k:') ? u.slice(2) : undefined);

/** The department of a "which code is used here?" question ("q:SC" → "SC"). */
export const askedForCode = (u: string): string | undefined => (u.startsWith('q:') ? u.slice(2) : undefined);

/** A pattern label without its parenthesised note, e.g. "-o, -acciu". */
export const shortPattern = (label: string) => label.split(' (')[0];

export const patternsIn = (ix: CountryIndex, code: string): NamePattern[] =>
  ix.namePatterns.filter((p) => p.codes.includes(code));

/** How a cue relates to a department: typical there, or seen there too. */
export type CueRole = 'core' | 'also';

/** The cues seen in a department, typical ones first, each in data order. */
export function cuesIn(ix: CountryIndex, code: string): { cue: Cue; role: CueRole }[] {
  const core = ix.cues.filter((c) => c.core.includes(code)).map((cue) => ({ cue, role: 'core' as const }));
  const also = ix.cues.filter((c) => c.also.includes(code)).map((cue) => ({ cue, role: 'also' as const }));
  return [...core, ...also];
}

/** The meta items seen in a country, typical ones first (same order as `cuesIn`); call on the meta view. */
export function metaIn(ix: CountryIndex, code: string): { cue: Cue; role: CueRole }[] {
  return cuesIn(ix, code);
}

/** The categories that have at least one item (call on the meta view), in `META_CATEGORIES` order. */
export const metaCategories = (ix: CountryIndex): MetaCategory[] =>
  META_CATEGORIES.filter((c) => ix.cues.some((x) => x.category === c));

/** The categories with at least 4 high-confidence items with a photo: enough for "Map → photo" (spec §3.4). */
export const nameCategories = (ix: CountryIndex): MetaCategory[] =>
  META_CATEGORIES.filter((c) => ix.cues.filter((x) => x.category === c && x.confidence === 'H' && hasMedia(x)).length >= 4);

/**
 * What a wrong tap on `unit` is compared with: its first core item of `category`, else its
 * first "also" item of it, else nothing. An item without a photo has nothing to compare.
 */
export function compareItem(ix: CountryIndex, unit: string, category: string): Cue | null {
  const here = cuesIn(ix, unit).filter((x) => x.cue.category === category && hasMedia(x.cue));
  return (here.find((x) => x.role === 'core') ?? here.find((x) => x.role === 'also'))?.cue ?? null;
}

/** Cues that are drilled: high confidence only; "Map → photo" also needs a photo. */
export const drilledCues = (ix: CountryIndex, kind?: QuestionKind) =>
  ix.cues.filter((c) => c.confidence === 'H' && (kind !== 'name' || hasMedia(c)));

/** A cue that can be a Practice tile: a photo, or sign lines. */
export const hasMedia = (c: Cue) => c.photos.length > 0 || (c.samples?.length ?? 0) > 0;

/** The display name of any item id. */
export function nameOf(ix: CountryIndex, u: string, how: NameStyle = ''): string {
  const code = codeOfItem(u);
  if (code) return code;
  const asked = askedForCode(u);
  if (asked) return nameOf(ix, asked, how || 'full');
  const landZone = zoneIdOf(u);
  if (landZone) return ix.landZoneById[landZone].name;
  const landExample = exampleIdOf(u);
  if (landExample) return ix.landExampleById[landExample].name;
  if (ix.regionByKey[u]) return ix.regionByKey[u].name;
  const d = ix.departmentByCode[u];
  if (d) {
    if (!codesShown(ix)) return d.name;
    if (how === 'num') return d.code;
    if (how === 'name') return d.name;
    return d.code + ' · ' + d.name;
  }
  if (ix.riverById[u]) return ix.riverById[u].name;
  if (ix.riverTownById[u]) return ix.riverTownById[u].name;
  if (ix.patternById[u]) return ix.patternById[u].label;
  if (ix.nameTownById[u]) return ix.nameTownById[u].name;
  if (ix.cueById[u]) return ix.cueById[u].name;
  const questionZone = zoneOfQuestion(ix, u);
  if (questionZone) return t('name.zone', { zone: questionZone, name: ix.phoneZoneById[questionZone].name });
  const choiceZone = zoneOfChoice(ix, u);
  if (choiceZone) return how === 'full' ? choiceZone + ' · ' + ix.phoneZoneById[choiceZone].name : choiceZone;
  return ix.cityById[u].name;
}

/** The region an item is in (itself for a region); the item itself when there is none. */
export const regionOf = (ix: CountryIndex, u: string) =>
  ix.regionByKey[u] ? u : (ix.departmentByCode[u]?.region ?? ix.cityById[u]?.region ?? u);

/** The departments a zone-set item covers: a phone zone, a pattern's area, or a town's pattern area. */
export function zoneOf(ix: CountryIndex, u: string): string[] {
  const code = codeOfItem(u);
  if (code) return ix.departmentsOfCode[code] ?? [];
  const zone = zoneOfQuestion(ix, u);
  if (zone) return ix.departmentsInZone[zone];
  if (ix.patternById[u]) return ix.patternById[u].codes;
  if (ix.nameTownById[u]) return ix.patternById[ix.nameTownById[u].pattern].codes;
  if (ix.cueById[u]) return ix.cueById[u].core;
  return [];
}

/** Text of the learn-mode tooltip for an item. */
export function tipText(ix: CountryIndex, set: StudySet, u: string): string {
  const d = ix.departmentByCode[u];
  if (isLandSet(set) && zoneIdOf(u)) return nameOf(ix, u);
  if (set === 'tel' && d && codesOnly(ix)) return nameOf(ix, u, 'full') + ' → ' + ix.codesOfDepartment[u].join(', ');
  if (set === 'tel' && d) {
    const local = localPrefixes(ix, u);
    const join = ix.country.phone.localPrefixJoin ?? ' ';
    return nameOf(ix, u, 'full') + ' → ' + ix.zoneOfDepartment[u] + (local.length ? join + local.join('/') : '');
  }
  if (set === 'nom' && d) {
    const ps = patternsIn(ix, u);
    return d.name + (ps.length ? ': ' + ps.map((p) => shortPattern(p.label)).join(' / ') : '');
  }
  if (isCueSet(set) && d) {
    const cs = cuesIn(ix, u);
    return d.name + (cs.length ? ': ' + cs.map((c) => c.cue.name).join(' / ') : '');
  }
  return nameOf(ix, u, 'full');
}

/** Few zones are each asked three times per round; many zones once. */
export const zoneQuestionCopies = (ix: CountryIndex) => (ix.phoneZones.length <= 8 ? [0, 1, 2] : [0]);

/**
 * Progress key; the copies of a find-the-zone question share one record. `signs` (`signQuiz`): reading a
 * department's sign name is a skill of its own, apart from knowing where it is.
 */
export function progressKeyOf(ix: CountryIndex, set: StudySet, u: string, signs = false): string {
  if (signs) return set + '|w:' + u;
  if (zoneIdOf(u)) return set + '|g:' + zoneIdOf(u);
  const zone = zoneOfQuestion(ix, u);
  return set + '|' + (zone ? 'Z' + zone : u);
}

/** Whether an outcome counts as a miss for the current question type. */
export const missed = (s: Pick<Settings, 'set' | 'kind'>, o: Outcome | undefined) => isMiss(o, isDistanceQuestion(s));

/**
 * Department codes that have an outline: the ones drawn and asked. `placed` is the set of
 * codes found in the outline (see `geometry.ts`).
 */
export const placedDepartments = (ix: CountryIndex, placed: ReadonlySet<string>) =>
  ix.departments.filter((d) => placed.has(d.code));

/** Every item of the current set and filters. */
export function pool(ix: CountryIndex, settings: Settings, placed: ReadonlySet<string>): string[] {
  const { set, mode, kind } = settings;
  if (oldOnNew(settings)) return placedDepartments(ix, placed).map((d) => d.code);
  if (isGroupSet(set)) return ix.regions.map((r) => r.key);
  if (isLandSet(set)) {
    if (mode === 'learn') return ix.landZones.map((z) => 'g:' + z.id);
    return kind === 'name'
      ? ix.landExamples.map((e) => 'x:' + e.id)
      : [0, 1, 2].flatMap((n) => ix.landZones.map((z) => 'g:' + z.id + '#' + n));
  }
  if (set === 'tel') {
    if (mode === 'learn' && codesOnly(ix)) return codesInScope(ix, settings.scope).map((c) => 'k:' + c);
    if (mode === 'learn') return ix.phoneZones.map((z) => z.zone);
    if (exactQuiz(ix, settings))
      return kind === 'name'
        ? placedDepartments(ix, placed)
            .filter((d) => ix.codesOfDepartment[d.code] && (!codesOnly(ix) || settings.scope === 'all' || d.region === settings.scope))
            .map((d) => 'q:' + d.code)
        : (codesOnly(ix) ? codesInScope(ix, settings.scope) : Object.keys(ix.departmentsOfCode))
            .filter((c) => ix.departmentsOfCode[c].some((d) => placed.has(d)))
            .map((c) => 'k:' + c);
    return kind === 'name'
      ? ix.departments
          .filter(
            (d) =>
              placed.has(d.code) &&
              (settings.phoneFilter === 'all' ||
                !ix.borderDepartments.length ||
                ix.borderDepartments.includes(d.code)),
          )
          .map((d) => d.code)
      : zoneQuestionCopies(ix).flatMap((i) => ix.phoneZones.map((z) => 'Z' + z.zone + '_' + i));
  }
  if (isMetaSet(set)) {
    if (mode === 'learn') return ix.cues.map((c) => c.id);
    const names = kind === 'name' ? nameCategories(ix) : null;
    return drilledCues(ix, kind)
      .filter((c) => (settings.cat === 'all' || c.category === settings.cat) && (!names || names.includes(c.category as MetaCategory)))
      .map((c) => c.id);
  }
  if (isCueSet(set)) return (mode === 'learn' ? ix.cues : drilledCues(ix, kind)).map((c) => c.id);
  if (set === 'nom')
    return kind === 'town' && mode === 'practice' ? ix.nameTowns.map((t) => t.id) : ix.namePatterns.map((p) => p.id);
  if (set === 'riv') {
    if (kind !== 'town' || mode !== 'practice') return ix.rivers.map((r) => r.id);
    return settings.river === 'all' ? ix.riverTowns.map((t) => t.id) : ix.riverById[settings.river].towns.slice();
  }
  const inScope = (x: { region?: string }) => settings.scope === 'all' || x.region === settings.scope;
  if (set === 'dep') return ix.departments.filter((d) => inScope(d) && placed.has(d.code)).map((d) => d.code);
  return ix.cities.filter(inScope).map((c) => c.id);
}

/** Sets the Area filter leaves alone: groups, rivers, zones (but not a codes-only `tel`) and landscape. */
const ignoresArea = (ix: CountryIndex, set: StudySet) =>
  isGroupSet(set) || set === 'riv' || (isZoneSet(set) && !(set === 'tel' && codesOnly(ix))) || isLandSet(set);

/** The departments of the Area filter, or null for the whole country (and sets it does not apply to). */
export const scopeCodes = (ix: CountryIndex, s: Settings): string[] | null =>
  s.scope === 'all' || ignoresArea(ix, s.set) ? null : ix.regionByKey[s.scope].codes;

/** Whether the Area filter applies: the country has regions and the set is filtered by area. */
export const areaFilterShown = (ix: CountryIndex, set: StudySet) =>
  ix.regions.length > 0 && !ignoresArea(ix, set);

/** What is under the pointer: the nearest visible city dot (city set), else the river or department element. */
export interface MapHit {
  city?: string | null;
  river?: string;
  department?: string;
}

/** The item of the current set under the pointer, or null. */
export function unitFromHit(ix: CountryIndex, settings: Settings, hit: MapHit): string | null {
  const { set } = settings;
  if (set === 'city') return hit.city ?? null;
  if (set === 'riv') return hit.river ?? null;
  const code = hit.department;
  if (!code) return null;
  if (set === 'tel' && codesOnly(ix))
    return settings.scope === 'all' || ix.departmentByCode[code].region === settings.scope ? code : null;
  if (isZoneSet(set) || oldOnNew(settings)) return code;
  if (isGroupSet(set)) return ix.departmentByCode[code].region ?? null;
  if (set === 'dep') {
    if (settings.scope !== 'all' && ix.departmentByCode[code].region !== settings.scope) return null;
    return code;
  }
  return null;
}
