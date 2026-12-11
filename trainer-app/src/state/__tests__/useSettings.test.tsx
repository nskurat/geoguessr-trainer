import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS } from '../../services/practice/settings';
import { MemoryTrainerStorage } from '../../test/memoryStorage';
import { useSettings } from '../useSettings';

const valid = { regionKeys: ['BRE'], riverIds: ['r0'], sets: ['reg', 'dep', 'riv'] as const };

describe('useSettings', () => {
  it('loads normalized settings with a kind the set offers, without saving', () => {
    const storage = new MemoryTrainerStorage({ set: 'dep', kind: 'town', scope: 'GONE' });
    const { result } = renderHook(() => useSettings(storage, valid));
    expect(result.current.settings).toEqual({ ...DEFAULT_SETTINGS, landRelief: false, set: 'dep', kind: 'find' });
    expect(storage.saves).toBe(0);
  });

  it('applies, normalizes, fits and saves an update, returning the new settings', () => {
    const storage = new MemoryTrainerStorage({ set: 'riv', kind: 'town' });
    const { result } = renderHook(() => useSettings(storage, valid));
    let returned;
    act(() => {
      returned = result.current.update({ set: 'dep', scope: 'BRE' });
    });
    expect(result.current.settings).toMatchObject({ set: 'dep', kind: 'find', scope: 'BRE' });
    expect(returned).toEqual(result.current.settings);
    expect(storage.settings).toEqual(result.current.settings);
  });

  it('rejects values the country does not have', () => {
    const storage = new MemoryTrainerStorage();
    const { result } = renderHook(() => useSettings(storage, valid));
    act(() => void result.current.update({ river: 'r9', set: 'tel' }));
    expect(result.current.settings.river).toBe('all');
    expect(result.current.settings.set).toBe('reg');
  });
});
