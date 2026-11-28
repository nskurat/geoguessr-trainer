import type { Outcome } from '../../types/trainer';
import type { Rng } from '../../utils/random';
import { createRound, type RoundState } from '../practice/round';
import type { MapPoint } from './geometry';

export interface Feedback {
  text: string;
  tone: 'ok' | 'mid' | 'no';
}

/** A practice round with the question on screen (moved from app/trainer.ts). */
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
}

export function newPracticeRound(id: number, items: string[], rng: Rng): PracticeRound {
  return {
    ...createRound(items, rng),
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
  };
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
