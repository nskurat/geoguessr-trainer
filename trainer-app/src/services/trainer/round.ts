import type { Outcome } from '../../types/trainer';
import type { Rng } from '../../utils/random';
import { createRound, type RoundState } from '../practice/round';
import type { MapPoint } from './geometry';

export interface Feedback {
  text: string;
  /** `hint`: neither right nor wrong (a visual cue seen there too). */
  tone: 'ok' | 'mid' | 'no' | 'hint';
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
  /** Country meta: the last wrong map tap (its country), compared with the answer; null otherwise. */
  tapped: string | null;
  feedback: Feedback | null;
  /** Bumped per question, so stale timers do nothing. */
  seq: number;
  askBy: 'num' | 'name';
  /** "Map → photo" (visual cues): the department shown in blue, one of the cue's core ones. */
  focus: string | null;
  /** Scripts: picks the sign line of each item shown, `samples[(sample + i) % n]`. */
  sample: number;
  choices: string[] | null;
  outcome: Outcome;
  distanceKm: number;
  /** Where a distance question was answered (drawn with a line to the answer). */
  guess: MapPoint | null;
  /** What happens by itself after `ms` unless the question changes first. */
  pending: { action: 'next' | 'reveal'; ms: number } | null;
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
    tapped: null,
    feedback: null,
    seq: 0,
    askBy: 'name',
    focus: null,
    sample: 0,
    choices: null,
    outcome: 0,
    distanceKm: 0,
    guess: null,
    pending: null,
  };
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
});
