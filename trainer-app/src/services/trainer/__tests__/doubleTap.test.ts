import { describe, expect, it } from 'vitest';
import { isDoubleTap } from '../doubleTap';

describe('isDoubleTap', () => {
  const prev = { t: 1000, x: 100, y: 100 };
  it('is false without a previous tap', () => {
    expect(isDoubleTap(null, { t: 1000, x: 0, y: 0 })).toBe(false);
  });
  it('is true for a quick, close second tap', () => {
    expect(isDoubleTap(prev, { t: 1200, x: 105, y: 108 })).toBe(true);
  });
  it('is false after too long', () => {
    expect(isDoubleTap(prev, { t: 1400, x: 100, y: 100 })).toBe(false);
  });
  it('is false when too far away', () => {
    expect(isDoubleTap(prev, { t: 1100, x: 130, y: 100 })).toBe(false);
  });
});
