/*
 * How each road is drawn and labelled, by mode and question (docs/specs/roads.md §2–§3): the
 * classes the zoom shows, the Learn selection, and in Practice the unlabelled target and
 * decoys of a find question, the wrong road's flash, the hint's pulse, the reveal's blink and
 * the highlighted road of a name question.
 */
import type { RoadClass } from '../../types/geo';
import type { LineItem } from '../roads/nearest';
import type { Geometry } from './geometry';
import type { MapState } from './mapState';
import { OUTCOME_COLORS } from './mapStyle';
import type { RoadView } from './roadView';

export interface RoadStyle {
  /** On the map (every class at its zoom, plus the roads a question or the selection asks for). */
  drawn: boolean;
  /** Wears its shield. */
  shield: boolean;
  /** Colour of the road's core line; '' for the default. */
  color: string;
  /** The selected road, or a name question's road: thicker, on top. */
  highlighted: boolean;
  /** Not the road asked about (name question). */
  faint: boolean;
  /** The wrong road just tapped. */
  flash: boolean;
  /** One of the hint's neighbours. */
  pulse: boolean;
  /** The revealed target. */
  blink: boolean;
  /** Find, step 2: a candidate wearing a blank shield (network prefix and a question mark). */
  blank: boolean;
}

const SEL = 'var(--road-sel)';
const RED = 'var(--red)';

/** `id`'s look in the current state. `flash` is the id of the road just tapped wrong, if any. */
export function roadStyle(
  s: MapState,
  view: RoadView,
  road: { id: string; class: RoadClass },
  flash: string | null,
): RoadStyle {
  const { settings, round, selected } = s;
  const { id } = road;
  const byClass = {
    drawn: view.visibility.drawn.includes(road.class),
    shield: view.visibility.shields.includes(road.class),
  };
  const plain: RoadStyle = {
    ...byClass,
    color: '',
    highlighted: false,
    faint: false,
    flash: false,
    pulse: false,
    blink: false,
    blank: false,
  };

  if (settings.mode === 'learn') {
    const sel = selected === id;
    return {
      ...plain,
      drawn: byClass.drawn || sel,
      shield: settings.labels !== 'off' && (byClass.shield || sel),
      highlighted: sel,
      color: sel ? SEL : '',
    };
  }

  const asked = round?.current ?? round?.last ?? null;
  if (!round || !asked) return plain;
  const isAsked = id === asked;

  if (settings.kind === 'name') {
    if (!isAsked) return round.choices?.includes(id) ? { ...plain, shield: false } : plain;
    return { ...plain, drawn: true, shield: round.waiting, highlighted: true, color: SEL };
  }

  // Find. Until the question ends, the target and its decoys look alike: drawn by class, no shield.
  const over = round.current === null;
  const unlabelled = !over && (isAsked || round.decoys.includes(id));
  const flashed = flash === id;
  const revealed = round.locked && isAsked;
  const hinted = round.pulse.includes(id);
  const shown = round.shown[id];
  const drawn = byClass.drawn || flashed || revealed || hinted || (over && isAsked);
  return {
    drawn,
    // Once the answer is shown, the decoys wear their numbers again: the player sees what they mixed it up with.
    shield: flashed || revealed || ((!unlabelled || round.locked) && byClass.shield),
    color: flashed ? RED : revealed ? SEL : !unlabelled && shown != null ? OUTCOME_COLORS[shown] : '',
    highlighted: flashed || revealed,
    faint: false,
    flash: flashed,
    pulse: hinted,
    blink: revealed,
    // A tapped road shows its number in the red flash, and the reveal shows every number.
    blank: unlabelled && drawn && round.findStep === 'road' && !round.locked && !flashed,
  };
}

/** The roads that are on the map, as lines for hit-testing (map units). */
export function drawnRoadLines(
  s: MapState,
  view: RoadView,
  geometry: Pick<Geometry, 'roads'>,
  flash: string | null = null,
): LineItem[] {
  return geometry.roads
    .filter((r) => roadStyle(s, view, r, flash).drawn)
    .map((r) => ({ id: r.id, parts: r.parts }));
}

/** Whether the find target is on the map at the moment (its class is drawn or it was revealed). */
export function targetDrawn(s: MapState, view: RoadView, geometry: Pick<Geometry, 'roadById'>): boolean {
  const target = s.round?.current;
  const road = target ? geometry.roadById[target] : undefined;
  return !road || roadStyle(s, view, road, null).drawn;
}

