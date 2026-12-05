/*
 * The shields on the map for one view (docs/specs/roads.md §2 "Look"): which roads wear one,
 * how big it is, what it keeps clear of (the tier-1 cities and their names), and where it goes
 * (`placeShields`). Pure. The map pins them to the roads per zoom level (`pinnedShieldMarks`)
 * and adds one in view for a road a question is about (`focusShieldMarks`).
 */
import type { Point, ShieldStyle } from '../../types/geo';
import { placeShields, type PixelRect, type ShieldLine } from '../roads/shields';
import type { Geometry, ViewBox } from './geometry';
import { estimateLabelSize } from './labelCollision';
import { cityStyle } from './mapLabels';
import type { MapState } from './mapState';
import { roadStyle } from './roadStyle';
import { roadViewState, type RoadView, type Size } from './roadView';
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

interface PlaceOptions {
  /** Top-left of the canvas the shields are placed on, map units, and its size in px at `z`. */
  origin: Point;
  canvas: Size;
  z: number;
  max: number;
  /** Roads wholly outside this rect (map units) are skipped. */
  cull?: ViewBox;
  /** Only these roads get shields. */
  only?: (id: string) => boolean;
  /** More boxes (px on the canvas) to keep clear of. */
  avoid?: PixelRect[];
}

/** Places the shields of the roads that wear one in `roadView`, on one canvas. */
function place(state: MapState, geometry: Geometry, roadView: RoadView, layout: ShieldLayout, flash: string | null, o: PlaceOptions): RoadShieldMark[] {
  const { ix } = state;
  const focus = new Set<string>();
  const lines: ShieldLine[] = [];
  const meta = new Map<string, { ref: string; style: ShieldStyle; width: number; blank?: true }>();
  const c = o.cull;
  for (const shape of geometry.roads) {
    if (o.only && !o.only(shape.id)) continue;
    const style = roadStyle(state, roadView, shape, flash);
    if (!style.drawn || !(style.shield || style.blank)) continue;
    // Roads wholly off screen are skipped without walking their parts.
    const b = shape.bbox;
    if (c && (b.x > c.x + c.w || b.x + b.w < c.x || b.y > c.y + c.h || b.y + b.h < c.y)) continue;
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
  return placeShields(lines, {
    z: o.z,
    origin: o.origin,
    size: o.canvas,
    spacing: layout.spacing,
    max: o.max,
    height: layout.height,
    avoid: [...cityBoxes(state, geometry, o.origin, o.z), ...(o.avoid ?? [])],
    always: focus,
  }).map((p) => ({ id: p.id, ...meta.get(p.id)!, at: p.at, height: layout.height }));
}

/** The shields for the view: one list entry per shield on screen, in priority order. */
export function roadShieldMarks({ state, geometry, full, view, size, layout, flash }: ShieldInput): RoadShieldMark[] {
  if (state.settings.set !== 'road' || size.width <= 0 || size.height <= 0) return [];
  const roadView = roadViewState(geometry.projection, view, full, size);
  const { visible } = roadView;
  return place(state, geometry, roadView, layout, flash, {
    origin: [visible.x, visible.y],
    canvas: size,
    z: screenScale(size, view),
    max: layout.max,
    cull: visible,
  });
}

/** Zoom levels of the pinned shields: each is this many times the last. */
export const SHIELD_LEVEL_STEP = 1.5;

/**
 * The zoom (px per map unit) the shields are pinned at for a view: the full view's, times
 * SHIELD_LEVEL_STEP for every step zoomed in, rounded down. The map is never zoomed out of its
 * level, so shields placed apart at the level stay apart on screen.
 */
export function shieldLevel(size: Size, full: ViewBox, view: ViewBox): number {
  const z0 = screenScale(size, full);
  const z = screenScale(size, view);
  const steps = Math.max(0, Math.floor(Math.log(z / z0) / Math.log(SHIELD_LEVEL_STEP) + 1e-6));
  return z0 * SHIELD_LEVEL_STEP ** steps;
}

export type PinnedInput = Omit<ShieldInput, 'view'> & { level: number };

/**
 * The shields pinned to the roads at a zoom level (docs/specs/roads.md §2): placed along each
 * whole road over the whole map, so a pan never moves them; they are placed again only when the
 * level changes. `state.z` should be the level.
 */
export function pinnedShieldMarks({ state, geometry, full, size, layout, flash, level }: PinnedInput): RoadShieldMark[] {
  if (state.settings.set !== 'road' || size.width <= 0 || size.height <= 0) return [];
  // Which classes wear shields: those that do at the deepest zoom of the level (a screen-sized
  // window over the middle of the map). The map hides the shields of a class not shown yet.
  const w = size.width / (level * SHIELD_LEVEL_STEP);
  const h = size.height / (level * SHIELD_LEVEL_STEP);
  const middle = { x: full.x + full.w / 2 - w / 2, y: full.y + full.h / 2 - h / 2, w, h };
  const roadView = roadViewState(geometry.projection, middle, full, size);
  return place(state, geometry, roadView, layout, flash, {
    origin: [full.x, full.y],
    canvas: { width: full.w * level, height: full.h * level },
    z: level,
    max: Infinity,
  });
}

/**
 * The roads a question or the selection is about must show a shield in the view: one whose
 * pinned shields all lie off screen gets one placed in the view, clear of the pinned ones.
 */
export function focusShieldMarks(input: ShieldInput & { pinned: readonly RoadShieldMark[] }): RoadShieldMark[] {
  const { state, geometry, full, view, size, layout, flash, pinned } = input;
  if (state.settings.set !== 'road' || size.width <= 0 || size.height <= 0) return [];
  const roadView = roadViewState(geometry.projection, view, full, size);
  const { visible } = roadView;
  const z = screenScale(size, view);
  const inside = (m: RoadShieldMark) => {
    const mx = m.width / 2 / z;
    const my = m.height / 2 / z;
    return m.at[0] - mx >= visible.x && m.at[0] + mx <= visible.x + visible.w && m.at[1] - my >= visible.y && m.at[1] + my <= visible.y + visible.h;
  };
  const shown = pinned.filter(inside);
  const missing = new Set<string>();
  for (const shape of geometry.roads) {
    const style = roadStyle(state, roadView, shape, flash);
    if (!style.drawn || !(style.highlighted || style.flash || style.blink || style.blank)) continue;
    if (!shown.some((m) => m.id === shape.id)) missing.add(shape.id);
  }
  if (!missing.size) return [];
  const origin: Point = [visible.x, visible.y];
  const avoid = shown.map((m) => ({ x: (m.at[0] - origin[0]) * z, y: (m.at[1] - origin[1]) * z, width: m.width, height: m.height }));
  return place(state, geometry, roadView, layout, flash, {
    origin,
    canvas: size,
    z,
    max: missing.size,
    cull: visible,
    only: (id) => missing.has(id),
    avoid,
  });
}
