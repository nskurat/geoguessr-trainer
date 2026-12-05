import { france } from '../../../data/france';
import { germany } from '../../../data/germany';
import { poland } from '../../../data/poland';
import { vietnam } from '../../../data/vietnam';
import { indexCountry, type CountryIndex } from '../../country/countryIndex';
import { MAX_REPEATS, recordOutcome } from '../../practice/round';
import { DEFAULT_SETTINGS, type Settings } from '../../practice/settings';
import type { Outcome } from '../../../types/trainer';
import type { Box } from '../geometry';
import type { MapState } from '../mapState';
import { cloneRound, newPracticeRound, type PracticeRound } from '../round';

export const fr = indexCountry(france, 'en');
export const pl = indexCountry(poland, 'en');
export const de = indexCountry(germany, 'en');
export const vn = indexCountry(vietnam, 'en');

/** Fake department boxes: a 10×10 square around each department's seat, in degrees ×10. */
export function fakeBoxes(ix: CountryIndex): Record<string, Box> {
  const boxes: Record<string, Box> = {};
  for (const d of ix.departments) {
    const cx = d.lon * 10;
    const cy = -d.lat * 10;
    boxes[d.code] = { x: cx - 5, y: cy - 5, w: 10, h: 10, cx, cy };
  }
  return boxes;
}

export const settingsOf = (patch: Partial<Settings>): Settings => ({ ...DEFAULT_SETTINGS, ...patch });

export const stateOf = (
  ix: CountryIndex,
  patch: Partial<Omit<MapState, 'settings'>> & { settings?: Partial<Settings> } = {},
): MapState => ({
  ix,
  round: null,
  selected: null,
  z: 1,
  ...patch,
  settings: settingsOf(patch.settings ?? {}),
});

/** A practice round as the trainer holds it; `patch` sets the moment (the queue is empty unless it says otherwise). */
export const roundOf = (items: string[], patch: Partial<PracticeRound> = {}): PracticeRound => ({
  ...newPracticeRound(1, items, () => 0),
  queue: [],
  ...patch,
});

/**
 * The moments of one question that is missed and comes back, as `usePractice` leaves the round
 * (`others`: at least four more items). An answer is either a tap on the map (clears `current`,
 * `last` stays) or a choice / distance guess (keeps `current` and sets `waiting`).
 */
export function retryStages(item: string, others: string[]) {
  const rng = () => 0;
  const ask = (r: PracticeRound, u: string): PracticeRound => ({
    ...cloneRound(r),
    queue: r.queue.filter((x) => x !== u),
    current: u,
    last: u,
    tries: 0,
    waiting: false,
    locked: false,
  });
  const answer = (r: PracticeRound, outcome: Outcome, missed: boolean, tap: boolean): PracticeRound => {
    const c = cloneRound(r);
    recordOutcome(c, c.current!, outcome, missed, rng);
    return tap ? { ...c, current: null } : { ...c, waiting: true };
  };
  const [first, second, third, fourth] = others;
  const asked = ask(roundOf([item, ...others], { queue: others.slice() }), item);

  // Missed, then the round moves on: the item is queued 3 places down (behind `third`).
  const movedOn = ask(answer(asked, 3, true, true), first);
  const retry = [second, third, item].reduce((r, u) => ask(r, u), movedOn);

  // Answered right on the retry; the round moves on to the last item.
  const finished = ask(answer(retry, 0, false, true), fourth);

  // Missed on every try: no repeats left, so it is finished with its last outcome.
  let spent = asked;
  for (let i = 0; i < MAX_REPEATS; i++) spent = ask(answer(spent, 3, true, true), item);

  return {
    asked,
    missedTap: answer(asked, 3, true, true),
    missedWait: answer(asked, 3, true, false),
    movedOn,
    retry,
    rightTap: answer(retry, 0, false, true),
    rightWait: answer(retry, 0, false, false),
    finished,
    outOfRepeats: ask(answer(spent, 3, true, true), first),
    rightFirst: ask(answer(asked, 0, false, true), first),
  };
}
