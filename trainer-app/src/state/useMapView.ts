import { useCallback, useState } from 'react';
import type { MapPoint, ViewBox } from '../services/trainer/geometry';
import { screenScale, zoomAround } from '../services/trainer/view';

/**
 * The map's viewBox and on-screen size. `z` (screen pixels per map unit) keeps text, dots and
 * strokes the same size at any zoom.
 */
export function useMapView(full: ViewBox) {
  const [view, setView] = useState<ViewBox>(full);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const z = screenScale(size, view);

  const zoomAt = useCallback(
    (factor: number, pt: MapPoint) => setView((v) => zoomAround(v, full, factor, pt)),
    [full],
  );
  /** Pans by a screen-pixel offset. */
  const pan = useCallback((dx: number, dy: number) => setView((v) => ({ ...v, x: v.x - dx / z, y: v.y - dy / z })), [z]);

  return { view, z, full, show: setView, zoomAt, pan, setSize };
}

export type MapViewState = ReturnType<typeof useMapView>;
