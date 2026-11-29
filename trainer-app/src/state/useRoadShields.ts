import { useMemo } from 'react';
import type { Geometry, ViewBox } from '../services/trainer/geometry';
import type { MapState } from '../services/trainer/mapState';
import { roadShieldMarks, shieldLayout, type RoadShieldMark } from '../services/trainer/roadShields';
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
 * The shields to draw on the Roads map. They are placed from the view once a zoom or pan has
 * settled (not on every frame of it); a question, a selection or a wrong tap places them at once.
 */
export function useRoadShields({ state, geometry, full, view, size, flash }: Options): RoadShieldMark[] {
  const viewport = useMemo(() => ({ view, size }), [view, size]);
  const settled = useSettled(viewport);
  // Before the first layout there is nothing settled to wait for.
  const at = settled.size.width > 0 ? settled : viewport;
  const { ix, settings, round, selected } = state;
  const on = settings.set === 'road';
  return useMemo(() => {
    if (!on || !geometry) return [];
    const s: MapState = { ix, settings, round, selected, z: screenScale(at.size, at.view) };
    return roadShieldMarks({ state: s, geometry, full, view: at.view, size: at.size, layout: shieldLayout(phone()), flash });
  }, [on, geometry, ix, settings, round, selected, full, at, flash]);
}
