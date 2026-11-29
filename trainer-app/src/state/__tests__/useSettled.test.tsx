import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SETTLE_MS, useSettled } from '../useSettled';

describe('useSettled', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('follows a value once it has rested, not while it keeps changing', () => {
    const { result, rerender } = renderHook(({ v }) => useSettled(v), { initialProps: { v: 1 } });
    expect(result.current).toBe(1);
    rerender({ v: 2 });
    act(() => void vi.advanceTimersByTime(SETTLE_MS - 20));
    rerender({ v: 3 });
    act(() => void vi.advanceTimersByTime(SETTLE_MS - 20));
    expect(result.current).toBe(1);
    act(() => void vi.advanceTimersByTime(20));
    expect(result.current).toBe(3);
  });
});
