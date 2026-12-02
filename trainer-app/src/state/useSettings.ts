import { useCallback, useRef, useState } from 'react';
import { fitKindToSet, normalizeSettings, type Settings } from '../services/practice/settings';
import type { TrainerStorage } from '../services/storage/trainerStorage';
import type { StudySet } from '../types/trainer';

/** What settings may hold for a country (see `normalizeSettings`). */
export interface ValidValues {
  regionKeys: string[];
  riverIds: string[];
  roadIds?: string[];
  sets?: readonly StudySet[];
  /** Whether the country has a relief layer. */
  relief?: boolean;
}

/**
 * The control bar's settings for one country: loaded from storage (normalized, with a
 * question kind the set offers), saved on every change. `update` returns the new settings
 * so a caller can act on them at once.
 */
export function useSettings(storage: TrainerStorage, valid: ValidValues) {
  const [settings, setSettings] = useState(() => fitKindToSet(normalizeSettings(storage.loadSettings(), valid)));
  const latest = useRef(settings);

  const update = useCallback(
    (patch: Partial<Settings>): Settings => {
      const next = fitKindToSet(normalizeSettings({ ...latest.current, ...patch }, valid));
      latest.current = next;
      storage.saveSettings(next);
      setSettings(next);
      return next;
    },
    [storage, valid],
  );

  return { settings, update };
}
