import { describe, expect, it } from 'vitest';
import type { RoadView } from '../roadView';
import { newPracticeRound } from '../round';
import { OUTCOME_COLORS } from '../mapStyle';
import { drawnRoadLines, roadStyle, targetDrawn } from '../roadStyle';
import { de, stateOf } from './fixtures';

const [a1, a2, a3] = ['a1', 'a2', 'a3'].map((id) => de.roadById[id]);
const class2 = de.roads.filter((r) => r.class === 2);
const [x, y, z2] = class2;

const view = (drawn: (1 | 2 | 3)[], shields: (1 | 2 | 3)[] = drawn): RoadView => ({
  widthKm: 500,
  zoomRatio: 1,
  visibility: { drawn, shields },
  visible: { x: 0, y: 0, w: 1, h: 1 },
});
const FULL = view([1]);
const ZOOMED = view([1, 2]);

const shapeOf = (r: { id: string; class: 1 | 2 | 3 }) => ({
  id: r.id,
  class: r.class,
  parts: [[[0, 0], [1, 1]] as [number, number][]],
  d: '',
  bbox: { x: 0, y: 0, w: 1, h: 1 },
});
const geometryOf = (roads: { id: string; class: 1 | 2 | 3 }[]) => ({
  roads: roads.map(shapeOf),
  roadById: Object.fromEntries(roads.map((r) => [r.id, shapeOf(r)])),
});

const learn = (patch: object = {}, labels: 'auto' | 'off' = 'auto') =>
  stateOf(de, { settings: { set: 'road', mode: 'learn', labels }, ...patch });
const round = (patch: object) => ({ ...newPracticeRound(1, [a1.id, x.id], () => 0), ...patch });
const find = (patch: object) =>
  stateOf(de, { settings: { set: 'road', mode: 'practice', kind: 'find' }, round: round(patch) });
const name = (patch: object) =>
  stateOf(de, { settings: { set: 'road', mode: 'practice', kind: 'name' }, round: round(patch) });

describe('roadStyle in learn mode', () => {
  it('draws and labels each class by the zoom', () => {
    expect(roadStyle(learn(), FULL, a1, null)).toMatchObject({ drawn: true, shield: true, highlighted: false });
    expect(roadStyle(learn(), FULL, x, null)).toMatchObject({ drawn: false, shield: false });
    expect(roadStyle(learn(), view([1, 2], [1]), x, null)).toMatchObject({ drawn: true, shield: false });
    expect(roadStyle(learn(), ZOOMED, x, null)).toMatchObject({ drawn: true, shield: true });
  });

  it('always draws the selected road, with its shield and the selection colour', () => {
    expect(roadStyle(learn({ selected: x.id }), FULL, x, null)).toEqual({
      drawn: true,
      shield: true,
      color: 'var(--road-sel)',
      highlighted: true,
      faint: false,
      flash: false,
      pulse: false,
      blink: false,
      blank: false,
    });
  });

  it('hides every shield when the labels are off, selected or not', () => {
    const s = learn({ selected: a1.id }, 'off');
    expect(roadStyle(s, ZOOMED, a1, null)).toMatchObject({ drawn: true, shield: false, highlighted: true });
    expect(roadStyle(s, ZOOMED, a2, null)).toMatchObject({ drawn: true, shield: false });
  });
});

describe('roadStyle for a find question', () => {
  const state = find({ current: a1.id, decoys: [a2.id], shown: { [a3.id]: 1 } });

  it('draws the target and its decoys alike, without a shield; every other road keeps its own', () => {
    expect(roadStyle(state, ZOOMED, a1, null)).toMatchObject({ drawn: true, shield: false, color: '' });
    expect(roadStyle(state, ZOOMED, a2, null)).toEqual(roadStyle(state, ZOOMED, a1, null));
    expect(roadStyle(state, ZOOMED, x, null)).toMatchObject({ drawn: true, shield: true });
  });

  it('colours roads answered earlier by their outcome, but never the target or a decoy', () => {
    expect(roadStyle(state, ZOOMED, a3, null).color).toBe(OUTCOME_COLORS[1]);
    const again = find({ current: a1.id, decoys: [a3.id], shown: { [a1.id]: 3, [a3.id]: 1 } });
    expect(roadStyle(again, ZOOMED, a1, null).color).toBe('');
    expect(roadStyle(again, ZOOMED, a3, null).color).toBe('');
  });

  it('does not draw a target whose class is not drawn yet', () => {
    const s = find({ current: x.id, decoys: [] });
    expect(roadStyle(s, FULL, x, null).drawn).toBe(false);
    expect(targetDrawn(s, FULL, geometryOf([x]))).toBe(false);
    expect(targetDrawn(s, ZOOMED, geometryOf([x]))).toBe(true);
    expect(targetDrawn(find({ current: a1.id }), FULL, geometryOf([a1]))).toBe(true);
    expect(targetDrawn(learn(), FULL, geometryOf([a1]))).toBe(true);
  });

  it('flashes a wrong tap red with its own shield, even a decoy or a road not drawn', () => {
    expect(roadStyle(state, ZOOMED, a2, a2.id)).toMatchObject({ flash: true, color: 'var(--red)', shield: true, drawn: true });
    expect(roadStyle(state, FULL, x, x.id)).toMatchObject({ drawn: true, shield: true });
  });

  it('pulses the hint neighbours and draws them even if their class is not', () => {
    const s = find({ current: a1.id, decoys: [], pulse: [x.id], hint: 'h' });
    expect(roadStyle(s, FULL, x, null)).toMatchObject({ pulse: true, drawn: true });
    expect(roadStyle(s, FULL, y, null)).toMatchObject({ pulse: false, drawn: false });
  });

  it('reveals the target blinking, with its shield, drawn at any zoom', () => {
    const s = find({ current: x.id, decoys: [y.id], locked: true });
    expect(roadStyle(s, FULL, x, null)).toMatchObject({
      blink: true,
      drawn: true,
      shield: true,
      color: 'var(--road-sel)',
    });
    // The decoys wear their numbers again, unhighlighted.
    expect(roadStyle(s, ZOOMED, y, null)).toMatchObject({ shield: true, blink: false, highlighted: false });
  });

  it('shows the target and decoys as every other road once the question is over', () => {
    const s = find({ current: null, last: a1.id, decoys: [a2.id], shown: { [a1.id]: 0 } });
    expect(roadStyle(s, ZOOMED, a1, null)).toMatchObject({ drawn: true, shield: true, color: OUTCOME_COLORS[0] });
    expect(roadStyle(s, ZOOMED, a2, null).shield).toBe(true);
  });

  it('ignores the labels setting and the Learn selection in practice', () => {
    const s = stateOf(de, {
      settings: { set: 'road', mode: 'practice', kind: 'find', labels: 'off' },
      round: round({ current: a1.id }),
      selected: a2.id,
    });
    expect(roadStyle(s, ZOOMED, a2, null)).toMatchObject({ shield: true, highlighted: false });
  });
});

describe('roadStyle: blank shields in find step 2', () => {
  it('blanks the drawn target and decoys once the road itself is asked', () => {
    const s = find({ current: a1.id, decoys: [a2.id], findStep: 'road' });
    expect(roadStyle(s, FULL, a1, null)).toMatchObject({ blank: true, shield: false });
    expect(roadStyle(s, FULL, a2, null).blank).toBe(true);
    expect(roadStyle(s, ZOOMED, x, null).blank).toBe(false);
  });

  it('blanks nothing in step 1, when the target is undrawn, or after the question', () => {
    expect(roadStyle(find({ current: a1.id, decoys: [a2.id] }), FULL, a1, null).blank).toBe(false);
    expect(roadStyle(find({ current: x.id, decoys: [], findStep: 'road' }), FULL, x, null).blank).toBe(false);
    expect(roadStyle(find({ current: null, last: a1.id, decoys: [a2.id], findStep: 'road' }), FULL, a1, null).blank).toBe(false);
  });

  it('shows the number of a road in its red flash, and every number at the reveal', () => {
    const asked = find({ current: a1.id, decoys: [a2.id], findStep: 'road' });
    expect(roadStyle(asked, FULL, a2, a2.id)).toMatchObject({ blank: false, shield: true, flash: true });
    const locked = find({ current: a1.id, decoys: [a2.id], findStep: 'road', locked: true });
    expect(roadStyle(locked, FULL, a1, null)).toMatchObject({ blank: false, shield: true, blink: true });
    expect(roadStyle(locked, FULL, a2, null)).toMatchObject({ blank: false, shield: true });
  });
});

describe('roadStyle for a name question', () => {
  it('highlights the road asked, drawn at any zoom, and leaves the others plain', () => {
    const s = name({ current: x.id });
    expect(roadStyle(s, FULL, x, null)).toMatchObject({ drawn: true, highlighted: true, shield: false, color: 'var(--road-sel)' });
    expect(roadStyle(s, ZOOMED, a1, null)).toMatchObject({ faint: false, shield: true, drawn: true });
    expect(roadStyle(s, FULL, y, null)).toMatchObject({ faint: false, drawn: false });
  });

  it('keeps the shield off a choice road without fading it; others keep their class shield', () => {
    const s = name({ current: x.id, choices: [x.id, a2.id] });
    expect(roadStyle(s, ZOOMED, a2, null)).toMatchObject({ shield: false, faint: false });
    expect(roadStyle(s, ZOOMED, a1, null)).toMatchObject({ shield: true, faint: false });
  });

  it('puts the right shield on the road once answered', () => {
    expect(roadStyle(name({ current: x.id, waiting: true }), FULL, x, null).shield).toBe(true);
  });
});

describe('drawnRoadLines', () => {
  it('lists the roads on the map for hit-testing', () => {
    const geometry = geometryOf([a1, a2, z2]);
    const lines = drawnRoadLines(learn(), FULL, geometry);
    expect(lines.map((l) => l.id)).toEqual([a1.id, a2.id].filter((id) => de.roadById[id].class === 1));
    expect(drawnRoadLines(learn({ selected: z2.id }), FULL, geometry).map((l) => l.id)).toContain(z2.id);
  });
});
