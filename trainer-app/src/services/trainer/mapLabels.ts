/* Which labels and dots show, and how. */
import { codesShown, isGroupSet, oldOnNew } from './items';
import { OUTCOME_COLORS, learnPattern } from './mapStyle';
import type { MapState } from './mapState';
import { revealed } from './round';

/** Learn-mode department labels: numbers when zoomed out, names when zoomed in (where codes are shown). */
export function departmentLabelMode(s: MapState): 'off' | 'name' | 'num' {
  const { settings, z } = s;
  if (!codesShown(s.ix)) return settings.labels === 'off' ? 'off' : 'name';
  if (settings.labels === 'auto') return z >= 2.6 ? 'name' : 'num';
  return settings.labels;
}

/** Whether the map shows the item's practice outcome (see `revealed`). */
const shown = (s: MapState, u: string) => !!s.round && revealed(s.round, u);

/** A department's label text, or null when hidden. */
export function departmentLabel(s: MapState, code: string): string | null {
  const { ix, settings } = s;
  if (settings.set !== 'dep') return null;
  const learn = settings.mode === 'learn';
  const d = ix.departmentByCode[code];
  const inScope = settings.scope === 'all' || d.region === settings.scope;
  const mode = departmentLabelMode(s);
  if (!(inScope && (learn ? mode !== 'off' : shown(s, code)))) return null;
  if (learn) return mode === 'name' ? d.name : d.code;
  return codesShown(ix) ? d.code + ' ' + d.name : d.name;
}

/**
 * Region labels (the successors' on the `suc` set): in Learn, once revealed in Practice, and
 * always for "Old on new map", where reading today's names is the skill (as on Google Maps).
 */
export const regionLabelShown = (s: MapState, key: string) =>
  isGroupSet(s.settings.set) && (s.settings.mode === 'learn' || oldOnNew(s.settings) || shown(s, key));

/** The river whose towns learn mode shows. */
export function learnRiver(s: MapState): string | null {
  const { ix, settings, selected } = s;
  if (settings.set !== 'riv' || settings.mode !== 'learn') return null;
  if (selected && ix.riverById[selected]) return selected;
  return settings.river !== 'all' ? settings.river : null;
}

export function riverLabelShown(s: MapState, id: string): boolean {
  const { ix, settings, round } = s;
  const currentTown = round?.current ? ix.riverTownById[round.current] : undefined;
  return (
    settings.set === 'riv' &&
    (settings.mode === 'learn' ||
      (settings.kind !== 'town' && shown(s, id)) ||
      (!!round && settings.kind === 'town' && round.waiting && !!currentTown?.rivers.includes(id)))
  );
}

/** A river town's dot: shown (with its label) and its outcome colour ('' for default). */
export function riverTownStyle(s: MapState, id: string): { show: boolean; fill: string } {
  const { ix, settings, round } = s;
  const learn = settings.mode === 'learn';
  let show = false;
  if (settings.set === 'riv') {
    const river = learnRiver(s);
    if (learn) show = !!river && ix.riverById[river].towns.includes(id);
    else if (round && settings.kind === 'town') show = shown(s, id) && round.current !== id;
  }
  return { show, fill: !learn && shown(s, id) ? OUTCOME_COLORS[round!.shown[id]] : '' };
}

/** A place-name town: its pattern's examples in learn mode, the answer once placed in practice. */
export function nameTownShown(s: MapState, id: string): boolean {
  const { ix, settings, round } = s;
  if (settings.set !== 'nom') return false;
  const t = ix.nameTownById[id];
  if (settings.mode === 'learn') {
    const p = learnPattern(s);
    return !!p && t.pattern === p.id && !t.extra;
  }
  return !!round && round.waiting && round.current === t.id && settings.kind === 'town';
}

export interface CityStyle {
  dot: boolean;
  text: boolean;
  /** The city asked about: a bigger blue dot. */
  big: boolean;
  pulse: boolean;
  /** '' for the default colour. */
  fill: string;
}

export function cityStyle(s: MapState, id: string): CityStyle {
  const { ix, settings, round, z } = s;
  const learn = settings.mode === 'learn';
  const c = ix.cityById[id];
  const inScope = settings.scope === 'all' || c.region === settings.scope;
  let dot = false;
  let text = false;
  if (settings.set === 'road') {
    // The big cities orient the roads; their labels are what the shields keep clear of.
    dot = c.tier === 1;
    text = c.tier === 1;
  } else if (settings.set === 'city' && inScope) {
    if (learn) {
      dot = true;
      text = c.tier === 1 || z >= 2 || settings.scope !== 'all';
    } else if (round) {
      const done = shown(s, id);
      if (settings.kind === 'dot') {
        dot = true;
        text = done && round.current !== id;
      } else {
        dot = done || (settings.kind === 'name' && round.current === id);
        text = done && round.current !== id;
      }
    }
  }
  const practising = settings.mode === 'practice' && !!round && round.current === id;
  const locked = practising && settings.kind === 'dot' && round!.locked;
  const big = practising && (settings.kind === 'name' || locked);
  const fill =
    !learn && shown(s, id) && round!.current !== id ? OUTCOME_COLORS[round!.shown[id]] : big ? 'var(--blue)' : '';
  return { dot, text, big, pulse: locked, fill };
}
