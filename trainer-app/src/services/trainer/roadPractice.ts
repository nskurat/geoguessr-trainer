/*
 * One tap in the Roads find question (docs/specs/roads.md §3): neutral taps cost nothing, a
 * wrong road flashes and teaches, the hint comes after the second miss and the reveal after
 * the third, a right tap records how long the search took. Pure: the caller records the
 * outcome (`finish`) and applies the flash.
 */
import { t } from '../../i18n';
import type { Outcome } from '../../types/trainer';
import type { CountryIndex } from '../country/countryIndex';
import type { RoadTap } from '../roads/tap';
import { roadHint } from './roadText';
import { cloneRound, medianSeconds, type PracticeRound } from './round';

/** The auto-advance after a right tap: a first-try find moves on faster. */
export const FIND_ADVANCE_MS = { first: 450, later: 800 };

export interface RoadFindStep {
  /** The round after the tap (the same object when the tap changed nothing). */
  round: PracticeRound;
  /** The road to flash red, if a wrong one was tapped. */
  flash: string | null;
  /** The revealed target was tapped: move on to the next question. */
  next: boolean;
}

/**
 * The round after `tap`, answering the find question on screen. `finish(r, outcome)` records
 * the outcome of the question (and into progress) on `r`, a copy; `now` is in ms.
 */
export function roadFindStep(
  ix: CountryIndex,
  r0: PracticeRound,
  tap: RoadTap,
  now: number,
  finish: (r: PracticeRound, outcome: Outcome) => void,
): RoadFindStep {
  const unchanged = { round: r0, flash: null, next: false };
  const target = r0.current ? ix.roadById[r0.current] : undefined;
  if (!target) return unchanged;
  const r = cloneRound(r0);

  // Revealed after three misses: only the target continues.
  if (r0.locked) {
    if (tap.kind !== 'road' || tap.id !== target.id) return unchanged;
    finish(r, 3);
    return { round: r, flash: null, next: true };
  }

  if (tap.kind !== 'road') {
    r.nudge = tap.kind === 'zoom' ? 'zoom' : 'none';
    r.feedback = null;
    return { round: r, flash: null, next: false };
  }

  r.nudge = null;
  if (tap.id === target.id) {
    const o = r.tries as Outcome;
    finish(r, o);
    const seconds = medianSeconds([now - r.shownAt]);
    r.times.push(now - r.shownAt);
    r.pulse = [];
    r.feedback = {
      text: (o === 0 ? t('fb.correct') + ' ' : t('fb.tryN', { n: o + 1 }) + '. ') + t('fb.roadFound', { s: seconds }),
      tone: o === 0 ? 'ok' : 'mid',
    };
    r.current = null;
    r.pending = { action: 'next', ms: o === 0 ? FIND_ADVANCE_MS.first : FIND_ADVANCE_MS.later };
    return { round: r, flash: null, next: false };
  }

  r.tries++;
  const thats = t('fb.roadThats', { ref: ix.roadById[tap.id]?.ref ?? '' });
  if (r.tries === 2) {
    const hint = roadHint(ix, target);
    r.hint = hint.text;
    r.pulse = hint.pulse;
  }
  if (r.tries >= 3) {
    r.locked = true;
    r.feedback = { text: `${thats} ${t('fb.roadHere', { ref: target.ref })}`, tone: 'no' };
  } else r.feedback = { text: thats, tone: 'no' };
  return { round: r, flash: tap.id, next: false };
}
