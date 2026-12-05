/*
 * Study items of the trainer and how they are named, by study set.
 *
 * Item ids, by study set:
 *   reg  region key ("BRE")        dep  department code ("29")
 *   suc  successor key ("vn-dong-thap"); department codes for "old on new map" questions
 *   city "c<n>"                     riv  river "r<n>"; river towns "t<n>"
 *   nom  pattern "p<n>"; towns "n<n>"
 *   road road id ("a7")
 *   tel  "Z<zone>_<copy>" for find-the-zone questions (each zone asked 3 times),
 *        "z<zone>" for zone answer choices, department codes otherwise.
 */
import { t } from '../../i18n';
import { en, type MessageKey } from '../../i18n/en';
import type { NamePattern, Road } from '../../types/geo';
import type { Mode, QuestionKind, StudySet } from '../../types/trainer';
import type { CountryIndex } from '../country/countryIndex';
import { isMiss } from '../practice/scoring';
import type { Settings } from '../practice/settings';
import type { Outcome } from '../../types/trainer';

/** How a department is named: by code, by name, both ("full"), or the set's default (''). */
export type NameStyle = 'num' | 'name' | 'full' | '';

/** Heading of a study set, from the country's copy. */
export const setLabel = (ix: CountryIndex, set: StudySet) => ix.copy.setLabels[set] ?? set;

/** Label of a question-type button: a set-specific one (`kind.tel.find`) or the default (`kind.find`). */
export function kindLabel(set: StudySet, kind: QuestionKind): string {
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

/** Phone zones and place-name patterns: questions are about areas made of departments. */
export const isZoneSet = (set: StudySet) => set === 'tel' || set === 'nom';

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

/** A pattern label without its parenthesised note, e.g. "-o, -acciu". */
export const shortPattern = (label: string) => label.split(' (')[0];

export const patternsIn = (ix: CountryIndex, code: string): NamePattern[] =>
  ix.namePatterns.filter((p) => p.codes.includes(code));

/** The display name of any item id. */
export function nameOf(ix: CountryIndex, u: string, how: NameStyle = ''): string {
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
  const road = ix.roadById[u];
  if (road) return how === 'full' && road.name ? road.ref + ' · ' + road.name : road.ref;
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
  const zone = zoneOfQuestion(ix, u);
  if (zone) return ix.departmentsInZone[zone];
  if (ix.patternById[u]) return ix.patternById[u].codes;
  if (ix.nameTownById[u]) return ix.patternById[ix.nameTownById[u].pattern].codes;
  return [];
}

/** Text of the learn-mode tooltip for an item. */
export function tipText(ix: CountryIndex, set: StudySet, u: string): string {
  const d = ix.departmentByCode[u];
  if (set === 'tel' && d) {
    const local = localPrefixes(ix, u);
    const join = ix.country.phone.localPrefixJoin ?? ' ';
    return nameOf(ix, u, 'full') + ' → ' + ix.zoneOfDepartment[u] + (local.length ? join + local.join('/') : '');
  }
  if (set === 'nom' && d) {
    const ps = patternsIn(ix, u);
    return d.name + (ps.length ? ': ' + ps.map((p) => shortPattern(p.label)).join(' / ') : '');
  }
  const road = ix.roadById[u];
  if (set === 'road' && road) return nameOf(ix, u, 'full') + ' · ' + roadEnds(ix, road);
  return nameOf(ix, u, 'full');
}

/** "Flensburg – Füssen": a road's two ends. */
export const roadEnds = (ix: CountryIndex, road: Road) =>
  ix.roadTownById[road.from].name + ' – ' + ix.roadTownById[road.to].name;

/** Few zones are each asked three times per round; many zones once. */
export const zoneQuestionCopies = (ix: CountryIndex) => (ix.phoneZones.length <= 8 ? [0, 1, 2] : [0]);

/** Progress key; the three copies of a find-the-zone question share one record. */
export function progressKeyOf(ix: CountryIndex, set: StudySet, u: string): string {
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
  if (set === 'tel') {
    if (mode === 'learn') return ix.phoneZones.map((z) => z.zone);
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
  if (set === 'nom')
    return kind === 'town' && mode === 'practice' ? ix.nameTowns.map((t) => t.id) : ix.namePatterns.map((p) => p.id);
  if (set === 'riv') {
    if (kind !== 'town' || mode !== 'practice') return ix.rivers.map((r) => r.id);
    return settings.river === 'all' ? ix.riverTowns.map((t) => t.id) : ix.riverById[settings.river].towns.slice();
  }
  const inScope = (x: { region?: string }) => settings.scope === 'all' || x.region === settings.scope;
  if (set === 'road') return roadsOf(ix, settings).map((r) => r.id);
  if (set === 'dep') return ix.departments.filter((d) => inScope(d) && placed.has(d.code)).map((d) => d.code);
  return ix.cities.filter(inScope).map((c) => c.id);
}

/**
 * The roads of the Road class filter, and in Practice of the Area filter (those crossing it:
 * a road is in the Learn pool whole, as it crosses areas).
 */
export function roadsOf(ix: CountryIndex, s: Pick<Settings, 'mode' | 'roadClass' | 'scope'>): Road[] {
  const area = s.mode === 'practice' && s.scope !== 'all' ? ix.regionByKey[s.scope]?.codes : undefined;
  return ix.roads.filter(
    (r) =>
      r.course.some((part) => part.length) &&
      (s.mode === 'learn' || s.roadClass === 'all' || String(r.class) === s.roadClass) &&
      (!area || r.codes.some((c) => area.includes(c))),
  );
}

/** The departments of the Area filter, or null for the whole country (and sets it does not apply to). */
export const scopeCodes = (ix: CountryIndex, s: Settings): string[] | null =>
  s.scope === 'all' || isGroupSet(s.set) || s.set === 'riv' || isZoneSet(s.set) || (s.set === 'road' && s.mode === 'learn')
    ? null
    : ix.regionByKey[s.scope].codes;

/**
 * Whether the Area filter applies: the country has regions and the set is filtered by area.
 * Roads cross areas, so Learn shows the whole network and only Practice has the filter.
 */
export const areaFilterShown = (ix: CountryIndex, set: StudySet, mode: Mode = 'practice') =>
  ix.regions.length > 0 && !(isGroupSet(set) || set === 'riv' || isZoneSet(set) || (set === 'road' && mode === 'learn'));

/** Whether the Road class filter applies: Practice on a Roads set with more than one class. */
export const roadClassShown = (ix: CountryIndex, set: StudySet, mode: Mode) =>
  set === 'road' && mode === 'practice' && new Set(ix.roads.map((r) => r.class)).size > 1;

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
  if (isZoneSet(set) || oldOnNew(settings)) return code;
  if (isGroupSet(set)) return ix.departmentByCode[code].region ?? null;
  if (set === 'dep') {
    if (settings.scope !== 'all' && ix.departmentByCode[code].region !== settings.scope) return null;
    return code;
  }
  return null;
}
