import { useCallback, useState } from 'react';
import type { MapPoint, ViewBox } from '../services/trainer/geometry';
import { MAX_ZOOM, screenScale, zoomAround } from '../services/trainer/view';

/**
 * The map's viewBox and on-screen size. `z` (screen pixels per map unit) keeps text, dots and
 * strokes the same size at any zoom. `framed` is the view the country, Area or River filter set last: the
 * phone map box takes its proportions, so zooming, panning or a pick never resizes it (docs/specs/phone-map.md). The map zooms in to the full width ÷ `maxZoom`.
 */
export function useMapView(full: ViewBox, maxZoom = MAX_ZOOM) {
  const [view, setView] = useState<ViewBox>(full);
  const [framed, setFramed] = useState<ViewBox>(full);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const z = screenScale(size, view);

  const zoomAt = useCallback(
    (factor: number, pt: MapPoint) => setView((v) => zoomAround(v, full, factor, pt, maxZoom)),
    [full, maxZoom],
  );
  /** Pans by a screen-pixel offset. */
  const pan = useCallback((dx: number, dy: number) => setView((v) => ({ ...v, x: v.x - dx / z, y: v.y - dy / z })), [z]);

  /** Shows a view and gives the map box its proportions. */
  const frame = useCallback((v: ViewBox) => {
    setFramed(v);
    setView(v);
  }, []);

  return { view, framed, z, full, size, show: setView, frame, zoomAt, pan, setSize };
}

