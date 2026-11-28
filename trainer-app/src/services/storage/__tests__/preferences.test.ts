import { describe, expect, it } from 'vitest';
import { LANG_KEY, localPreferences } from '../preferences';
import type { StorageLike } from '../trainerStorage';

function memory(): StorageLike {
  const m = new Map<string, string>();
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
    removeItem: (k) => void m.delete(k),
  };
}

describe('localPreferences', () => {
  it('reads back what it wrote', () => {
    const store = memory();
    const p = localPreferences(() => store);
    expect(p.read(LANG_KEY)).toBeNull();
    p.write(LANG_KEY, 'en');
    expect(p.read(LANG_KEY)).toBe('en');
  });

  it('reads nothing and drops writes when storage is missing or throws', () => {
    const throwing: StorageLike = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
      removeItem: () => {},
    };
    for (const p of [localPreferences(() => null), localPreferences(() => throwing)]) {
      expect(() => p.write(LANG_KEY, 'be')).not.toThrow();
      expect(p.read(LANG_KEY)).toBeNull();
    }
  });
});
