import { useMemo } from 'react';
import type { Geometry, ViewBox } from '../services/trainer/geometry';
import type { MapState } from '../services/trainer/mapState';
import { focusShieldMarks, pinnedShieldMarks, shieldLayout, shieldLevel, type RoadShieldMark } from '../services/trainer/roadShields';
import type { Size } from '../services/trainer/roadView';
import { screenScale } from '../services/trainer/view';
import { useSettled } from './useSettled';

interface Options {
  state: MapState;
  geometry: Geometry | null;
  full: ViewBox;
  view: ViewBox;
  size: Size;
  flash: string | null;
}

const phone = () => typeof matchMedia === 'function' && matchMedia('(max-width: 600px)').matches;

/**
 * The shields to draw on the Roads map (docs/specs/roads.md §2). They are pinned to the roads
 * per zoom level, so a pan moves them with the map and never re-places them; a new level (read
 * once a zoom has settled), a question, a selection or a wrong tap places them again. A road the
 * question is about whose pinned shields are all off screen gets one in view.
 */
export function useRoadShields({ state, geometry, full, view, size, flash }: Options): RoadShieldMark[] {
  const viewport = useMemo(() => ({ view, size }), [view, size]);
  const settled = useSettled(viewport);
  // Before the first layout there is nothing settled to wait for.
  const at = settled.size.width > 0 ? settled : viewport;
  const { ix, settings, round, selected } = state;
  const on = settings.set === 'road';
  const { width, height } = at.size;
  const level = shieldLevel(at.size, full, at.view);
  const pinned = useMemo(() => {
    if (!on || !geometry) return [];
    const s: MapState = { ix, settings, round, selected, z: level };
    return pinnedShieldMarks({ state: s, geometry, full, size: { width, height }, layout: shieldLayout(phone()), flash, level });
  }, [on, geometry, ix, settings, round, selected, full, width, height, level, flash]);
  return useMemo(() => {
    if (!on || !geometry) return pinned;
    const s: MapState = { ix, settings, round, selected, z: screenScale(at.size, at.view) };
    const extra = focusShieldMarks({ state: s, geometry, full, view: at.view, size: at.size, layout: shieldLayout(phone()), flash, pinned });
    return extra.length ? [...pinned, ...extra] : pinned;
  }, [on, geometry, ix, settings, round, selected, full, at, flash, pinned]);
}
