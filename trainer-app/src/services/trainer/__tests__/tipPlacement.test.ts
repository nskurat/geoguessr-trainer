import { describe, expect, it } from 'vitest';
import { EDGE, placeTip, TIP_GAP } from '../tipPlacement';

const size = { w: 300, h: 200 };

describe('placeTip', () => {
  it('centres the tip above the pointer when it fits', () => {
    expect(placeTip(500, 400, size, 1000, 600)).toEqual({ left: 350, top: 400 - TIP_GAP - 200 });
  });

  it('goes below near the top edge and stays inside the sides', () => {
    expect(placeTip(20, 50, size, 1000, 600)).toEqual({ left: EDGE, top: 50 + TIP_GAP });
    expect(placeTip(990, 50, size, 1000, 600).left).toBe(1000 - 300 - EDGE);
  });

  it('goes beside the pointer when neither above nor below fits', () => {
    const p = placeTip(200, 200, size, 1000, 380);
    expect(p.left).toBe(200 + TIP_GAP);
    expect(p.top).toBe(100);
    expect(placeTip(900, 200, size, 1000, 380).left).toBe(900 - TIP_GAP - 300);
  });
});
