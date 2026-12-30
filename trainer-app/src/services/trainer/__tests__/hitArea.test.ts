import { describe, expect, it } from 'vitest';
import { NEIGHBOUR_REACH_PX, resolveTouch, unitsNear, type ScreenBox } from '../hitArea';

// At the full view on a phone: a Paris-like cluster (a 6 px unit ringed by 10 px ones) next
// to a big unit, and an isolated small unit (Belfort-like) far away.
const boxes: ScreenBox[] = [
  { code: '75', x: 100, y: 100, w: 6, h: 6 },
  { code: '92', x: 90, y: 100, w: 10, h: 12 },
  { code: '93', x: 103, y: 88, w: 12, h: 12 },
  { code: '77', x: 116, y: 80, w: 80, h: 90 },
  { code: '90', x: 300, y: 300, w: 10, h: 15 },
  { code: '25', x: 310, y: 290, w: 60, h: 60 },
];

/** Every unit is close to the finger: only the boxes decide. */
const all = new Map(['75', '92', '93', '77', '90', '25', 'a', 'b', 'tiny', 'kisii', 'nyamira'].map((c) => [c, 0]));

describe('unitsNear', () => {
  it('finds the units within reach of the finger, not beyond', () => {
    // A unit left of x = 0, another right of x = 8, and one starting past the reach.
    const at = (x: number, y: number) => (x < 0 ? 'left' : x > 8 ? 'right' : y > NEIGHBOUR_REACH_PX + 1 ? 'far' : undefined);
    expect(unitsNear({ x: 1, y: 0 }, at)).toEqual(new Map([['left', 2], ['right', 8]]));
    expect(unitsNear({ x: 4, y: -50 }, () => undefined)).toEqual(new Map());
  });
});

describe('resolveTouch', () => {
  it('gives an isolated small unit a finger-sized target taken from its big neighbour', () => {
    expect(resolveTouch('25', { x: 318, y: 307 }, boxes, all)).toEqual({ unit: '90' });
    expect(resolveTouch(undefined, { x: 292, y: 307 }, boxes, all)).toEqual({ unit: '90' });
    expect(resolveTouch('90', { x: 305, y: 307 }, boxes, all)).toEqual({ unit: '90' });
  });

  it('leaves a tap well inside a big neighbour to that neighbour', () => {
    // New York and Connecticut at the full view on a 390 px phone.
    const states = [
      { code: 'NY', x: 294.33, y: 547.02, w: 48.79, h: 37.94 },
      { code: 'CT', x: 331.61, y: 572.19, w: 11.9, h: 8.69 },
    ];
    const inNewYork = { x: 322.79, y: 562.83 };
    expect(resolveTouch('NY', inNewYork, states, new Map([['NY', 2]]))).toEqual({ unit: 'NY' });
    expect(resolveTouch('NY', { x: 337, y: 565 }, states, new Map([['NY', 2], ['CT', 8]]))).toEqual({ unit: 'CT' });
    // No big unit under the finger (the sea): the whole target counts.
    expect(resolveTouch(undefined, inNewYork, states, new Map())).toEqual({ unit: 'CT' });
  });

  it('gives a unit just under the minimum hardly any reach into a big neighbour', () => {
    // Isère and Drôme: Drôme lacks 2 px, so 1 px on each side.
    const units = [
      { code: 'big', x: 0, y: 0, w: 60, h: 60 },
      { code: 'nearly', x: 20, y: 20, w: 30, h: 40 },
    ];
    expect(resolveTouch('big', { x: 30, y: 30 }, units, new Map([['nearly', 6]]))).toEqual({ unit: 'big' });
  });

  it('zooms in on a dense cluster, enough for its smallest unit to reach the touch size', () => {
    expect(resolveTouch('75', { x: 103, y: 103 }, boxes, all)).toEqual({ zoom: 32 / 6 });
    expect(resolveTouch('77', { x: 117, y: 100 }, boxes, all)).toEqual({ zoom: 32 / 6 });
  });

  it('still zooms from a big unit when one of two small neighbours is in reach', () => {
    const point = { x: 117, y: 100 };
    expect(resolveTouch('77', point, boxes, new Map([['93', 4]]))).toEqual({ zoom: 32 / 6 });
    expect(resolveTouch('77', point, boxes, new Map())).toEqual({ unit: '77' });
  });

  it('sizes the zoom on the cluster near the finger, not only the units under it', () => {
    // 'tiny' is not under the finger but close: the zoom must make it big enough too.
    const cluster = [
      { code: 'a', x: 0, y: 0, w: 10, h: 10 },
      { code: 'b', x: 12, y: 0, w: 10, h: 10 },
      { code: 'tiny', x: 30, y: 4, w: 4, h: 4 },
    ];
    expect(resolveTouch('a', { x: 11, y: 5 }, cluster, all)).toEqual({ zoom: 8 });
  });

  it('zooms at least twice', () => {
    const near = [
      { code: 'a', x: 0, y: 0, w: 20, h: 20 },
      { code: 'b', x: 22, y: 0, w: 20, h: 20 },
    ];
    expect(resolveTouch('a', { x: 21, y: 10 }, near, all)).toEqual({ zoom: 2 });
  });

  it('answers exactly once the zoom has brought the smallest unit to the minimum, rounding included', () => {
    // Kenya's Kisii and Nyamira after the zoom on a phone: Nyamira's box overlaps Kisii's and is a hair under 32 px.
    const zoomed = [
      { code: 'kisii', x: 49.64, y: 335.81, w: 41.18, h: 48.04 },
      { code: 'nyamira', x: 66.84, y: 326.41, w: 31.999999, h: 48.94 },
    ];
    expect(resolveTouch('kisii', { x: 70.2, y: 359.8 }, zoomed, all)).toEqual({ unit: 'kisii' });
  });

  it('leaves taps away from small units alone', () => {
    expect(resolveTouch('77', { x: 180, y: 160 }, boxes, all)).toEqual({ unit: '77' });
    expect(resolveTouch(undefined, { x: 600, y: 600 }, boxes, all)).toEqual({ unit: undefined });
  });

  it('does nothing when every unit is big enough', () => {
    expect(resolveTouch('92', { x: 101, y: 103 }, boxes, all, 4)).toEqual({ unit: '92' });
  });
});
