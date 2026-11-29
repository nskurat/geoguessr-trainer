import { describe, expect, it } from 'vitest';
import type { LineItem } from '../nearest';
import { resolveRoadTap, tapTolerance } from '../tap';

const lines: LineItem[] = [
  { id: 'h', parts: [[[0, 0], [100, 0]]] },
  { id: 'v', parts: [[[50, -50], [50, 50]]] },
  { id: 'twin', parts: [[[0, 2], [100, 2]]] },
  { id: 'far', parts: [[[0, 10], [100, 10]]] },
];

describe('tapTolerance', () => {
  it('is 12 px for a mouse or pen and 20 px for a finger', () => {
    expect(tapTolerance('mouse')).toBe(12);
    expect(tapTolerance('pen')).toBe(12);
    expect(tapTolerance(undefined)).toBe(12);
    expect(tapTolerance('touch')).toBe(20);
  });
});

describe('resolveRoadTap', () => {
  it('answers the road nearest to the tap', () => {
    expect(resolveRoadTap({ point: [10, -8], z: 1, lines })).toEqual({ kind: 'road', id: 'h' });
    expect(resolveRoadTap({ point: [58, 30], z: 1, lines })).toEqual({ kind: 'road', id: 'v' });
  });

  it('is neutral when no road is in reach', () => {
    expect(resolveRoadTap({ point: [10, -40], z: 1, lines })).toEqual({ kind: 'none' });
    expect(resolveRoadTap({ point: [10, 0], z: 1, lines: [] })).toEqual({ kind: 'none' });
  });

  it('measures the tolerance in screen pixels, whatever the zoom', () => {
    // 8 map units away: 8 px at z = 1 (in reach), 80 px at z = 10 (out of reach).
    expect(resolveRoadTap({ point: [10, -8], z: 1, lines }).kind).toBe('road');
    expect(resolveRoadTap({ point: [10, -8], z: 10, lines }).kind).toBe('none');
    // 0.8 map units away is 8 px at z = 10.
    expect(resolveRoadTap({ point: [10, -0.8], z: 10, lines }).kind).toBe('road');
  });

  it('gives a finger 20 px and a mouse 12', () => {
    const point: [number, number] = [10, -16];
    expect(resolveRoadTap({ point, z: 1, lines, pointerType: 'mouse' }).kind).toBe('none');
    expect(resolveRoadTap({ point, z: 1, lines, pointerType: 'touch' })).toEqual({ kind: 'road', id: 'h' });
  });

  it('counts a tie within 3 px for the target, whichever road it is', () => {
    expect(resolveRoadTap({ point: [20, 3], z: 1, lines, target: 'h' })).toEqual({ kind: 'road', id: 'h' });
    expect(resolveRoadTap({ point: [20, -0.5], z: 1, lines, target: 'twin' })).toEqual({ kind: 'road', id: 'twin' });
  });

  it('gives a tap that is clearly on another road to that road', () => {
    expect(resolveRoadTap({ point: [20, 9.5], z: 1, lines, target: 'h' })).toEqual({ kind: 'road', id: 'far' });
    expect(resolveRoadTap({ point: [49, 40], z: 1, lines, target: 'h' })).toEqual({ kind: 'road', id: 'v' });
  });

  it('nudges to zoom in while the target is not drawn, whatever is tapped', () => {
    expect(resolveRoadTap({ point: [10, 0], z: 1, lines, target: 'h', targetDrawn: false })).toEqual({ kind: 'zoom' });
    expect(resolveRoadTap({ point: [10, 0], z: 1, lines, target: 'h', targetDrawn: true }).kind).toBe('road');
  });
});
