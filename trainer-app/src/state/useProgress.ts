import { useCallback, useRef, useState } from 'react';
import { progressStats, recordAnswer, recordRetry, type ProgressRecords } from '../services/practice/spacedRepetition';
import type { TrainerStorage } from '../services/storage/trainerStorage';
import type { StudySet } from '../types/trainer';

/**
 * Spaced-repetition progress for one country (Leitner records by progress key), saved on
 * every change. `now` is injectable for tests.
 */
export function useProgress(storage: TrainerStorage, now: () => number = Date.now) {
  const [progress, setProgress] = useState<ProgressRecords>(() => storage.loadProgress());
  const latest = useRef(progress);

  const commit = useCallback(
    (next: ProgressRecords) => {
      latest.current = next;
      storage.saveProgress(next);
      setProgress(next);
    },
    [storage],
  );

  /** Records an answer to the item with progress key `key`. */
  const record = useCallback(
    (key: string, missed: boolean) => {
      const p = latest.current;
      commit({ ...p, [key]: recordAnswer(p[key], missed, now()) });
    },
    [commit, now],
  );

  /** Records a right answer on a retry (after a miss in the same round) to the item with progress key `key`. */
  const retried = useCallback(
    (key: string) => {
      const p = latest.current;
      const r = recordRetry(p[key], now());
      if (r && r !== p[key]) commit({ ...p, [key]: r });
    },
    [commit, now],
  );

  /** Forgets everything learnt in one study set; returns the records left. */
  const resetSet = useCallback(
    (set: StudySet) => {
      const next = { ...latest.current };
      for (const k of Object.keys(next)) if (k.startsWith(set + '|')) delete next[k];
      commit(next);
      return next;
    },
    [commit],
  );

  const stats = useCallback((keys: string[]) => progressStats(keys, progress, now()), [progress, now]);

  return { progress, record, retried, resetSet, stats };
}
