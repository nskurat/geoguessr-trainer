import { describe, expect, it } from 'vitest';
import { germany } from '../../../data/germany';
import { projectionFromAffine } from '../../geo/projection';
import { parseViewBox } from '../geometry';
import { ROAD_ZOOM_CAP, kmPerUnit, roadViewState, visibleRect } from '../roadView';
import { zoomAround } from '../view';

const projection = projectionFromAffine(germany.outline.affine!, germany.projectionRefLat);
const full = parseViewBox(germany.outline.viewBox);
const centre = { x: full.x + full.w / 2, y: full.y + full.h / 2 };
const zoomed = (f: number) => ({ x: centre.x - (full.w * f) / 2, y: centre.y - (full.h * f) / 2, w: full.w * f, h: full.h * f });
const phone = { width: 390, height: 600 };
const desktop = { width: 800, height: 600 };

describe('kmPerUnit', () => {
  it("measures Germany's map: about 1.4 km per unit", () => {
    expect(kmPerUnit(projection, centre)).toBeGreaterThan(1.3);
    expect(kmPerUnit(projection, centre)).toBeLessThan(1.6);
  });

  it('is smaller further north, where the Mercator plane stretches', () => {
    expect(kmPerUnit(projection, { x: centre.x, y: full.y })).toBeLessThan(kmPerUnit(projection, { x: centre.x, y: full.y + full.h }));
  });
});

describe('visibleRect', () => {
  it('is the view where the box has its aspect, and wider where the box is wider', () => {
    const view = { x: 10, y: 20, w: 100, h: 50 };
    expect(visibleRect(view, { width: 400, height: 200 })).toEqual(view);
    const wide = visibleRect(view, { width: 800, height: 200 });
    expect(wide).toEqual({ x: -40, y: 20, w: 200, h: 50 });
  });

  it('is the viewBox before the map has a size', () => {
    const view = { x: 1, y: 2, w: 30, h: 40 };
    expect(visibleRect(view, { width: 0, height: 0 })).toEqual(view);
  });
});

describe('roadViewState', () => {
  it('draws only the trunk roads at the full view', () => {
    const v = roadViewState(projection, full, full, phone);
    expect(v.zoomRatio).toBe(1);
    expect(v.visibility).toEqual({ drawn: [1], shields: [1] });
    expect(v.widthKm).toBeGreaterThan(600);
  });

  it('still draws the trunk roads when a wide road is framed wider than the full view', () => {
    const v = roadViewState(projection, zoomed(1.2), full, phone);
    expect(v.zoomRatio).toBe(1);
    expect(v.visibility.drawn).toEqual([1]);
  });

  it('measures the screen, not the viewBox: a wide box spans more km', () => {
    expect(roadViewState(projection, full, full, desktop).widthKm).toBeGreaterThan(roadViewState(projection, full, full, phone).widthKm);
  });

  it('adds the regional class as the view narrows, then its shields', () => {
    const drawn = (f: number, size = phone) => roadViewState(projection, zoomed(f), full, size).visibility;
    expect(drawn(0.5).drawn).toEqual([1]);
    expect(drawn(0.4)).toEqual({ drawn: [1, 2], shields: [1] });
    expect(drawn(0.2)).toEqual({ drawn: [1, 2], shields: [1, 2] });
  });

  it('reaches every class and its shields at the deepest zoom the Roads set allows', () => {
    let view = full;
    for (let i = 0; i < 40; i++) view = zoomAround(view, full, 0.5, centre, ROAD_ZOOM_CAP);
    expect(view.w).toBeCloseTo(full.w / ROAD_ZOOM_CAP);
    const v = roadViewState(projection, view, full, phone);
    expect(v.visibility.drawn).toEqual([1, 2, 3]);
    expect(v.visibility.shields).toEqual([1, 2, 3]);
  });

  it('cannot reach that deep with the map\'s usual cap', () => {
    let view = full;
    for (let i = 0; i < 40; i++) view = zoomAround(view, full, 0.5, centre);
    expect(view.w).toBeCloseTo(full.w / 14);
  });
});
