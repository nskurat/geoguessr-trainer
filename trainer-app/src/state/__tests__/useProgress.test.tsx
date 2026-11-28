import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryTrainerStorage } from '../../test/memoryStorage';
import { useProgress } from '../useProgress';

describe('useProgress', () => {
  const now = () => 1_000_000;

  it('records answers into Leitner boxes and saves them', () => {
    const storage = new MemoryTrainerStorage();
    const { result } = renderHook(() => useProgress(storage, now));
    act(() => result.current.record('dep|29', false));
    expect(result.current.progress['dep|29']).toEqual({ box: 1, seenAt: 1_000_000 });
    act(() => result.current.record('dep|29', false));
    expect(result.current.progress['dep|29'].box).toBe(2);
    act(() => result.current.record('dep|29', true));
    expect(result.current.progress['dep|29'].box).toBe(0);
    expect(storage.progress).toEqual(result.current.progress);
  });

  it('resets one study set only', () => {
    const storage = new MemoryTrainerStorage(null, {
      'dep|29': { box: 3, seenAt: 1 },
      'reg|BRE': { box: 2, seenAt: 1 },
    });
    const { result } = renderHook(() => useProgress(storage, now));
    act(() => result.current.resetSet('dep'));
    expect(Object.keys(result.current.progress)).toEqual(['reg|BRE']);
    expect(storage.progress).toEqual({ 'reg|BRE': { box: 2, seenAt: 1 } });
  });

  it('reports stats over progress keys', () => {
    const storage = new MemoryTrainerStorage(null, { 'dep|29': { box: 5, seenAt: 999_999 } });
    const { result } = renderHook(() => useProgress(storage, now));
    const st = result.current.stats(['dep|29', 'dep|56']);
    expect(st.total).toBe(2);
    expect(st.fresh).toBe(1);
  });
});
