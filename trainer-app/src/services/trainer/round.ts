import type { Outcome } from '../../types/trainer';
import type { Rng } from '../../utils/random';
import { createRound, type RoundState } from '../practice/round';
import type { MapPoint } from './geometry';

export interface Feedback {
  text: string;
  tone: 'ok' | 'mid' | 'no';
}

/** A practice round with the question on screen. */
export interface PracticeRound extends RoundState {
  /** Bumped per round started, so stale timers of an earlier round do nothing. */
  id: number;
  current: string | null;
  /** The item last asked, kept on screen while the next one is scheduled. */
  last: string | null;
  tries: number;
  /** Three wrong taps: the answer blinks and must be tapped to continue. */
  locked: boolean;
  /** Answered; waiting for the user (or a timer) to move on. */
  waiting: boolean;
  wrong: string[];
  feedback: Feedback | null;
  /** Bumped per question, so stale timers do nothing. */
  seq: number;
  askBy: 'num' | 'name';
  choices: string[] | null;
  outcome: Outcome;
  distanceKm: number;
  /** Where a distance question was answered (drawn with a line to the answer). */
  guess: MapPoint | null;
  /** What happens by itself after `ms` unless the question changes first. */
  pending: { action: 'next' | 'reveal'; ms: number } | null;
  /** Roads, find: the target's lookalikes, drawn like it (no shield) so it cannot be found by elimination. */
  decoys: string[];
  /** Roads, find: the pattern hint shown after the second miss. */
  hint: string | null;
  /** Roads, find: the roads the hint pulses (the target's neighbours in the pattern). */
  pulse: string[];
  /** Roads, find: why the last tap counted for nothing ("none": no road there; "zoom": not drawn yet). */
  nudge: 'none' | 'zoom' | null;
  /** Roads, find: 'near' while the target may need step 1, 'road' once the road itself is asked. */
  findStep: 'near' | 'road';
  /** Roads, find: where step 2 is framed (map units); null when the round does not frame it. */
  frameAt: MapPoint | null;
  /** Roads, find: when the question was shown (ms since the epoch). */
  shownAt: number;
  /** Roads, find: how long each right tap of the round took (ms). */
  times: number[];
}

export function newPracticeRound(id: number, items: string[], rng: Rng, ordered = false): PracticeRound {
  return {
    ...createRound(items, rng, ordered),
    id,
    current: null,
    last: null,
    tries: 0,
    locked: false,
    waiting: false,
    wrong: [],
    feedback: null,
    seq: 0,
    askBy: 'name',
    choices: null,
    outcome: 0,
    distanceKm: 0,
    guess: null,
    pending: null,
    decoys: [],
    hint: null,
    pulse: [],
    nudge: null,
    findStep: 'near',
    frameAt: null,
    shownAt: 0,
    times: [],
  };
}

/** The median of the times (ms) in whole seconds, at least 1; 0 for none. */
export function medianSeconds(times: readonly number[]): number {
  if (!times.length) return 0;
  const sorted = times.slice().sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  const ms = sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  return Math.max(1, Math.round(ms / 1000));
}

/**
 * Whether the map may show an item's latest outcome (its colour, label and dot). A missed
 * item that is still due (the question asked now, or queued for a retry) stays hidden so the
 * retry is a real question; only the answer just given shows, until the round moves on.
 * Items finished for the round (right first time, answered on a retry, or out of repeats)
 * show as they ended.
 */
export function revealed(r: Pick<PracticeRound, 'shown' | 'queue' | 'current' | 'last' | 'waiting'>, u: string): boolean {
  if (r.shown[u] == null) return false;
  // Name and distance answers keep `current` and set `waiting`; a tap on the map clears `current`.
  const justAnswered = r.current === u ? r.waiting : r.current === null && r.last === u;
  return justAnswered || (r.current !== u && !r.queue.includes(u));
}

/** A copy to change: `recordOutcome` updates a round in place. */
export const cloneRound = (r: PracticeRound): PracticeRound => ({
  ...r,
  queue: r.queue.slice(),
  first: { ...r.first },
  shown: { ...r.shown },
  repeats: { ...r.repeats },
  wrong: r.wrong.slice(),
  decoys: r.decoys.slice(),
  pulse: r.pulse.slice(),
  times: r.times.slice(),
});
