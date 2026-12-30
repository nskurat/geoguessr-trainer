/* Colours of the map's departments and rivers, and which layers show. */
import { askedForCode, codeOfItem, codesOnly, groupAnswers, isCueSet, isGroupSet, isLandSet, isZoneSet, zoneOf } from './items';
import { exampleIdOf, zoneIdOf } from './landscape';
import type { MapState } from './mapState';
import { revealed } from './round';

/** Map colours of the four outcomes: first try, second, third, missed. */
export const OUTCOME_COLORS = ['var(--ok)', 'var(--y)', 'var(--or)', 'var(--red)'];

export const mix = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, var(--land))`;
export const hueFill = (hue: number) => `hsl(${hue} var(--rs) var(--rl))`;

/** Without regions, each department gets its own hue in learn mode (golden-angle steps). */
export const ownHue = (s: MapState, code: string) =>
  (s.ix.departments.findIndex((d) => d.code === code) * 137.508) % 360;

/** Learn-mode pattern: the selected one, or the first if nothing (or a department) is selected. */
export function learnPattern(s: MapState) {
  const { ix, selected } = s;
  if (selected && ix.patternById[selected]) return ix.patternById[selected];
  return selected && ix.departmentByCode[selected] ? null : ix.namePatterns[0];
}

/** Fill of a department seen "too" for a cue: the SVG hatch (`MapView` defs); `muted` after an answer. */
export const ALSO_HATCH = 'url(#alsoHatch)';
export const ALSO_HATCH_MUTED = 'url(#alsoHatchMuted)';

/** Learn-mode visual cue: the selected one, or the first if nothing is selected; null when a department is. */
export function learnCue(s: MapState) {
  const { ix, selected } = s;
  if (selected && ix.cueById[selected]) return ix.cueById[selected];
  return selected && ix.departmentByCode[selected] ? null : (ix.cues[0] ?? null);
}

/** The anchor place to draw: the Learn cue's, or the answered question's in "Photo → map". */
export function anchorShown(s: MapState) {
  const { ix, settings, round } = s;
  if (!isCueSet(settings.set)) return null;
  if (settings.mode === 'learn') return learnCue(s)?.anchor ?? null;
  if (settings.kind === 'find' && round?.current && round.waiting) return ix.cueById[round.current]?.anchor ?? null;
  return null;
}

function cueFill(s: MapState, code: string, learn: boolean): string {
  const { ix, settings, round, selected } = s;
  if (learn) {
    const c = learnCue(s);
    // A province is selected: tint it, in a colour that does not mean "typical".
    if (!c) return code === selected ? mix('var(--blue)', 45) : 'var(--land)';
    // An anchored cue is lighter, so the eye goes to the ring rather than the border.
    if (c.core.includes(code)) return mix('var(--hl)', c.anchor ? 35 : 60);
    return c.also.includes(code) ? ALSO_HATCH : 'var(--land)';
  }
  if (!round || !round.current) return 'var(--land)';
  if (settings.kind === 'name') return code === round.focus ? 'var(--blue)' : 'var(--land)';
  const c = ix.cueById[round.current];
  if (round.waiting && c) {
    if (c.core.includes(code)) return round.outcome === 0 ? mix('var(--ok)', 75) : mix('var(--red)', 60);
    if (c.also.includes(code)) return ALSO_HATCH_MUTED;
  }
  return 'var(--land)';
}

/** Codes-only set in learn mode: the picked code's departments, or every department in its own (or its region's) hue. */
function learnCodeFill(s: MapState, code: string): string {
  const { ix, selected } = s;
  const picked = selected ? codeOfItem(selected) : undefined;
  if (!picked) {
    const region = ix.departmentByCode[code].region;
    return hueFill(region ? ix.regionByKey[region].hue : ownHue(s, code));
  }
  if (ix.departmentsOfCode[picked]?.includes(code)) return mix('var(--hl)', 60);
  return ix.alsoOfCode[picked]?.includes(code) ? ALSO_HATCH : 'var(--land)';
}

function zoneFill(s: MapState, code: string, learn: boolean): string {
  const { ix, settings, round } = s;
  if (isCueSet(settings.set)) return cueFill(s, code, learn);
  if (settings.set === 'tel' && learn && codesOnly(ix)) return learnCodeFill(s, code);
  if (settings.set === 'tel' && learn) return hueFill(ix.phoneZoneById[ix.zoneOfDepartment[code]].hue);
  if (learn) {
    const p = learnPattern(s);
    return p && p.codes.includes(code) ? mix('var(--hl)', 60) : 'var(--land)';
  }
  if (!round || !round.current) return 'var(--land)';
  if (settings.set === 'tel' && settings.kind === 'name') {
    // "Which code is used here?" asks "q:<department>" (docs/specs/area-codes.md).
    const asked = askedForCode(round.current);
    const u = asked ? 'q:' + code : code;
    if (code === (asked ?? round.current)) return 'var(--blue)';
    return revealed(round, u) ? OUTCOME_COLORS[round.shown[u]] : 'var(--land)';
  }
  const zone = zoneOf(ix, round.current);
  if (settings.kind === 'name') return zone.includes(code) ? mix('var(--blue)', 70) : 'var(--land)';
  if (round.waiting && zone.includes(code)) return round.outcome === 0 ? mix('var(--ok)', 75) : mix('var(--red)', 60);
  if (round.waiting && ix.alsoOfCode[codeOfItem(round.current) ?? '']?.includes(code)) return ALSO_HATCH_MUTED;
  return 'var(--land)';
}

export interface DepartmentStyle {
  fill: string;
  stroke: string;
  /** Outside the Area filter. */
  out: boolean;
  pulse: boolean;
}

export function departmentStyle(s: MapState, code: string): DepartmentStyle {
  const { ix, settings, round } = s;
  const learn = settings.mode === 'learn';
  const { set } = settings;
  const region = ix.departmentByCode[code].region;
  if (isLandSet(set)) return { fill: 'var(--land)', stroke: 'var(--dline)', out: false, pulse: false };
  const groups = groupAnswers(settings);
  const inScope = isGroupSet(set) || settings.scope === 'all' || region === settings.scope;
  let fill: string;
  if (!inScope) fill = 'var(--off)';
  else if (learn && set !== 'city') fill = hueFill(region ? ix.regionByKey[region].hue : ownHue(s, code));
  else fill = 'var(--land)';
  if (!learn && round && set !== 'city' && set !== 'riv') {
    const u = groups ? (region ?? code) : code;
    if (revealed(round, u)) fill = OUTCOME_COLORS[round.shown[u]];
    if (u === round.current && (settings.kind === 'name' || round.locked)) fill = 'var(--blue)';
  }
  if (isZoneSet(set)) fill = zoneFill(s, code, learn);
  // A codes-only set follows the Area filter; a code's units outside it still light up with the answer.
  const lit = fill !== 'var(--land)' && !(learn && !s.selected?.startsWith('k:'));
  if (!inScope && set === 'tel' && codesOnly(ix) && !lit) fill = 'var(--off)';
  const pulse =
    !isZoneSet(set) &&
    !learn &&
    !!round?.locked &&
    set !== 'city' &&
    set !== 'riv' &&
    (groups ? region : code) === round.current;
  // Groups hide the borders inside them; Learn on successors keeps the old ones, thin, to show
  // what each new unit is made of. Practice shows only the new borders, as Google Maps does.
  const innerHidden = set === 'reg' || (set === 'suc' && !learn);
  return { fill, stroke: innerHidden ? fill : 'var(--dline)', out: !inScope, pulse };
}

export interface RiverStyle {
  /** '' for the default colour. */
  color: string;
  /** Highlighted rivers are drawn thicker and on top. */
  highlighted: boolean;
  pulse: boolean;
}

export function riverStyle(s: MapState, id: string): RiverStyle {
  const { ix, settings, round, selected } = s;
  const learn = settings.mode === 'learn';
  const town = round?.current ? ix.riverTownById[round.current] : undefined;
  let color = '';
  if (learn) {
    if (selected === id || (!selected && settings.river === id)) color = 'var(--hl)';
  } else if (round && settings.kind !== 'town') {
    if (revealed(round, id)) color = OUTCOME_COLORS[round.shown[id]];
    if (id === round.current && (settings.kind === 'name' || round.locked)) color = 'var(--hl)';
  } else if (round && settings.kind === 'town' && round.waiting && town?.rivers.includes(id)) {
    color = 'var(--hl)';
  }
  return { color, highlighted: color === 'var(--hl)', pulse: !learn && !!round?.locked && id === round.current };
}

/** The zone a Practice answer was just given for: shown once answered, never before. */
function landAnswerZone(s: MapState): string | null {
  const { ix, round } = s;
  if (!round) return null;
  const u = round.current ? (round.waiting ? round.current : null) : round.last;
  if (!u) return null;
  const example = exampleIdOf(u);
  return example ? (ix.landExampleById[example]?.zone ?? null) : (zoneIdOf(u) ?? null);
}

export interface LandZoneStyle {
  show: boolean;
  fill: string;
  /** The selected zone in Learn. */
  selected: boolean;
}

/**
 * A landscape zone's overlay. Learn: every zone, in its hue. Practice: nothing before the
 * answer (the overlay would give it away), then the answer zone in its outcome colour; a
 * wrong tap flashes the tapped zone red.
 */
export function landZoneStyle(s: MapState, id: string, flash: string | null = null): LandZoneStyle {
  const { ix, settings, selected } = s;
  const zone = ix.landZoneById[id];
  const isSelected = selected === 'g:' + id;
  if (flash === 'g:' + id) return { show: true, fill: 'var(--red)', selected: false };
  if (settings.mode === 'learn') return { show: true, fill: `hsl(${zone.hue} 55% 55% / .38)`, selected: isSelected };
  if (landAnswerZone(s) !== id) return { show: false, fill: '', selected: false };
  // The outcome colours of the round legend: first try, second, third, missed.
  const fill = mix(OUTCOME_COLORS[s.round!.outcome], 55);
  return { show: true, fill, selected: false };
}

/** An example place's dot (the asked one, in Practice `name`) and its name (once answered). */
export function landExampleShown(s: MapState, id: string): { dot: boolean; text: boolean } {
  const { settings, round } = s;
  if (settings.set !== 'land' || settings.mode !== 'practice' || settings.kind !== 'name' || !round) {
    return { dot: false, text: false };
  }
  const current = round.current === 'x:' + id;
  return { dot: current, text: current && round.waiting };
}

/** Which optional layers show for the set and mode. */
export function layersShown(s: MapState) {
  const { set, mode } = s.settings;
  const learn = mode === 'learn';
  return {
    rivers: set === 'riv',
    zones: set === 'tel' && learn,
    prefixes: set === 'tel' && learn,
    nameTowns: set === 'nom',
    anchors: isCueSet(set),
  };
}
