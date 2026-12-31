import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useMapView } from '../useMapView';

const full = { x: 0, y: 0, w: 600, h: 300 };
const area = { x: 10, y: 10, w: 100, h: 200 };

describe('useMapView', () => {
  it('frames the full view first, then the view a filter sets', () => {
    const { result } = renderHook(() => useMapView(full));
    expect(result.current.framed).toEqual(full);
    act(() => result.current.frame(area));
    expect(result.current.view).toEqual(area);
    expect(result.current.framed).toEqual(area);
  });

  it('keeps the frame when the player zooms, pans or picks', () => {
    const { result } = renderHook(() => useMapView(full));
    act(() => result.current.frame(area));
    const framed = result.current.framed;
    act(() => result.current.zoomAt(0.5, { x: 50, y: 50 }));
    act(() => result.current.pan(5, 5));
    act(() => result.current.show({ x: 0, y: 0, w: 20, h: 20 }));
    expect(result.current.view.w).toBe(20);
    expect(result.current.framed).toBe(framed);
  });
});
