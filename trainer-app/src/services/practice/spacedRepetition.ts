import { shuffle, type Rng } from '../../utils/random';

/** One item's Leitner box and when it was last answered. */
export interface BoxRecord {
  box: number;
  seenAt: number;
  /** Box 0 only: missed, then answered right on a retry in the same round (at `seenAt`). */
  retried?: boolean;
}

/** Progress for every item studied, keyed by `<set>|<item id>`. */
export type ProgressRecords = Record<string, BoxRecord>;

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Wait before an item in each box is due again: box 0 at once, then 10 min, 1 h, 1 day, 3 days, a week. */
export const REVIEW_INTERVALS_MS = [0, 10 * MINUTE, HOUR, DAY, 3 * DAY, 7 * DAY] as const;
export const MAX_BOX = REVIEW_INTERVALS_MS.length - 1;
/** Items in this box or above count as "solid". */
export const SOLID_BOX = 3;

/** A right answer moves the item up a box; a miss sends it back to box 0. */
export function recordAnswer(previous: BoxRecord | undefined, missed: boolean, now: number): BoxRecord {
  return { box: missed ? 0 : Math.min(MAX_BOX, (previous?.box ?? 0) + 1), seenAt: now };
}

/** A missed item answered right on a retry: still box 0, resting from now. Other records are kept. */
export function recordRetry(previous: BoxRecord | undefined, now: number): BoxRecord | undefined {
  return previous?.box === 0 ? { box: 0, seenAt: now, retried: true } : previous;
}

export function isDue(record: BoxRecord, now: number): boolean {
  return now - record.seenAt >= REVIEW_INTERVALS_MS[record.box];
}

export interface ProgressStats {
  solid: number;
  due: number;
  /** Never answered. */
  fresh: number;
  total: number;
}

/** Counts over the distinct keys. */
export function progressStats(keys: string[], records: ProgressRecords, now: number): ProgressStats {
  const stats: ProgressStats = { solid: 0, due: 0, fresh: 0, total: 0 };
  for (const key of new Set(keys)) {
    stats.total++;
    const r = records[key];
    if (!r) {
      stats.fresh++;
      continue;
    }
    if (r.box >= SOLID_BOX) stats.solid++;
    if (isDue(r, now)) stats.due++;
  }
  return stats;
}

/** At most this share of a round (rounded up) goes to missed items, so a round still brings new ones. */
export const MISSED_SHARE = 1 / 3;
/** How long a miss answered right on a retry rests before it is asked first again. */
export const RELEARN_MS = 10 * MINUTE;

/** Scores from here up are urgent: misses that have rested and overdue reviews. */
const URGENT = 2;

/**
 * Higher means ask sooner: missed items that have rested (a miss never answered right rests
 * no time, one answered right on a retry `RELEARN_MS`), then overdue items (lower boxes
 * first), then misses still resting, then new items, then items not yet due (the closer to
 * due, the sooner). A little randomness keeps rounds from repeating in the same order.
 */
export function roundPriority(record: BoxRecord | undefined, now: number, rng: Rng): number {
  if (!record) return 1 + rng() * 0.9;
  if (record.box === 0)
    return !record.retried || now - record.seenAt >= RELEARN_MS ? 3 + rng() * 0.1 : 1.9 + rng() * 0.05;
  const overdue = (now - record.seenAt) / REVIEW_INTERVALS_MS[record.box];
  return overdue >= 1 ? URGENT + (MAX_BOX - record.box) / MAX_BOX + rng() * 0.1 : overdue * 0.5 + rng() * 0.1;
}

/**
 * The `size` highest-priority items, or all of them if there are no more than that. Missed
 * items take at most `MISSED_SHARE` of the round; more of them come in only before items not
 * yet due. In asking order: the urgent items (rested misses, overdue reviews) first, then
 * the rest, each part shuffled.
 */
export function pickRound<T>(
  items: T[],
  size: number | 'all',
  keyOf: (item: T) => string,
  records: ProgressRecords,
  now: number,
  rng: Rng,
): T[] {
  const n = size === 'all' ? items.length : size;
  const ranked = items
    .map((item) => {
      const record = records[keyOf(item)];
      return { item, missed: record?.box === 0, score: roundPriority(record, now, rng) };
    })
    .sort((a, b) => b.score - a.score);
  let chosen = ranked;
  if (items.length > n) {
    const missed = ranked.filter((x) => x.missed);
    const rest = ranked.filter((x) => !x.missed);
    const cap = Math.ceil(n * MISSED_SHARE);
    // Items not yet due score below 1, after any extra missed ones.
    const notDueAt = rest.findIndex((x) => x.score < 1);
    const after = notDueAt < 0 ? rest.length : notDueAt;
    const first = [...missed.slice(0, cap), ...rest.slice(0, after)].sort((a, b) => b.score - a.score);
    chosen = [...first, ...missed.slice(cap), ...rest.slice(after)].slice(0, n);
  }
  const urgent = chosen.filter((x) => x.score >= URGENT);
  const others = chosen.filter((x) => x.score < URGENT);
  return [...shuffle(urgent, rng), ...shuffle(others, rng)].map((x) => x.item);
}
