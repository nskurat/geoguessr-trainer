/*
 * The shields on the map for one view (docs/specs/roads.md §2 "Look"): which roads wear one,
 * how big it is, what it keeps clear of (the tier-1 cities and their names), and where it goes
 * (`placeShields`). Pure; the caller runs it when a zoom or pan settles.
 */
import type { Point, ShieldStyle } from '../../types/geo';
import { placeShields, type PixelRect, type ShieldLine } from '../roads/shields';
import type { Geometry, ViewBox } from './geometry';
import { estimateLabelSize } from './labelCollision';
import { cityStyle } from './mapLabels';
import type { MapState } from './mapState';
import { roadStyle } from './roadStyle';
import { roadViewState, type Size } from './roadView';
import { screenScale } from './view';

/** The shield's size and how many fit on screen: smaller and fewer on phones. */
export interface ShieldLayout {
  fontSize: number;
  height: number;
  /** Space either side of the number. */
  padX: number;
  /** On-screen length of road per shield. */
  spacing: number;
  /** Most shields on screen. */
  max: number;
}

export const shieldLayout = (phone: boolean): ShieldLayout =>
  phone
    ? { fontSize: 10, height: 16, padX: 5, spacing: 160, max: 10 }
    : { fontSize: 11, height: 18, padX: 6, spacing: 220, max: 20 };

/** A shield's width in px: its number in Archivo bold, with padding. */
export const shieldWidth = (ref: string, l: ShieldLayout) => Math.ceil(ref.length * l.fontSize * 0.6 + 2 * l.padX);

/** "A 7" → "A ?", "PE-1N" → "PE-?": the network prefix of a ref with a question mark. */
export function blankRef(ref: string): string {
  const prefix = ref.replace(/\d.*$/, '').trimEnd();
  return prefix + (prefix.endsWith('-') ? '' : ' ') + '?';
}

export interface RoadShieldMark {
  id: string;
  ref: string;
  style: ShieldStyle;
  /** Centre, in map units. */
  at: Point;
  /** In px. */
  width: number;
  height: number;
  /** A candidate of the find question: its number is hidden. */
  blank?: true;
}

/** Priority of a shield: the road the question or the selection is about, then class 1, then class 2. */
const PRIORITY = { focus: 10, class1: 3, class2: 2, class3: 1 } as const;

export interface ShieldInput {
  state: MapState;
  geometry: Geometry;
  full: ViewBox;
  view: ViewBox;
  size: Size;
  layout: ShieldLayout;
  /** The road just tapped wrong, if any. */
  flash: string | null;
}

/** Boxes (px, relative to the viewport) the shields keep clear of: tier-1 city dots and their names. */
export function cityBoxes(state: MapState, geometry: Geometry, origin: Point, z: number, fontSize = 12): PixelRect[] {
  const boxes: PixelRect[] = [];
  for (const c of state.ix.cities) {
    const s = cityStyle(state, c.id);
    if (!s.dot) continue;
    const at = geometry.pos[c.id];
    if (!at) continue;
    const x = (at[0] - origin[0]) * z;
    const y = (at[1] - origin[1]) * z;
    boxes.push({ x, y, width: 10, height: 10 });
    if (s.text) {
      const label = estimateLabelSize(c.name, fontSize);
      boxes.push({ x: x + 7 + label.width / 2, y, width: label.width, height: label.height });
    }
  }
  return boxes;
}

/** The shields for the view: one list entry per shield on screen, in priority order. */
export function roadShieldMarks({ state, geometry, full, view, size, layout, flash }: ShieldInput): RoadShieldMark[] {
  const { ix, settings } = state;
  if (settings.set !== 'road' || size.width <= 0 || size.height <= 0) return [];
  const roadView = roadViewState(geometry.projection, view, full, size);
  const { visible } = roadView;
  const z = screenScale(size, view);
  const focus = new Set<string>();
  const lines: ShieldLine[] = [];
  const meta = new Map<string, { ref: string; style: ShieldStyle; width: number; blank?: true }>();
  for (const shape of geometry.roads) {
    const style = roadStyle(state, roadView, shape, flash);
    if (!style.drawn || !(style.shield || style.blank)) continue;
    // Roads wholly off screen are skipped without walking their parts.
    const b = shape.bbox;
    if (b.x > visible.x + visible.w || b.x + b.w < visible.x || b.y > visible.y + visible.h || b.y + b.h < visible.y) continue;
    const road = ix.roadById[shape.id];
    const network = ix.roadNetworkById[road.network];
    const ref = style.blank ? blankRef(road.ref) : road.ref;
    const width = shieldWidth(ref, layout);
    const special = style.highlighted || style.flash || style.blink || style.blank;
    if (special) focus.add(shape.id);
    meta.set(shape.id, { ref, style: network?.shield ?? 'white', width, ...(style.blank ? { blank: true as const } : {}) });
    lines.push({
      id: shape.id,
      priority: special ? PRIORITY.focus : shape.class === 1 ? PRIORITY.class1 : shape.class === 2 ? PRIORITY.class2 : PRIORITY.class3,
      width,
      parts: shape.parts,
    });
  }
  const origin: Point = [visible.x, visible.y];
  return placeShields(lines, {
    z,
    origin,
    size,
    spacing: layout.spacing,
    max: layout.max,
    height: layout.height,
    avoid: cityBoxes(state, geometry, origin, z),
    always: focus,
  }).map((p) => ({ id: p.id, ...meta.get(p.id)!, at: p.at, height: layout.height }));
}
