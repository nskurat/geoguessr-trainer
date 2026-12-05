import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { t } from '../i18n';
import type { CountryIndex } from '../services/country/countryIndex';
import { haversineKm } from '../services/geo/projection';
import { pickRoadDecoys } from '../services/roads/decoys';
import type { RoadTap } from '../services/roads/tap';
import { recordOutcome } from '../services/practice/round';
import {
  CITY_DISTANCE_BANDS,
  RIVER_TOWN_DISTANCE_BANDS,
  distanceOutcome,
} from '../services/practice/scoring';
import type { Settings } from '../services/practice/settings';
import { pickRound, type ProgressRecords } from '../services/practice/spacedRepetition';
import type { Geometry, MapPoint } from '../services/trainer/geometry';
import {
  codesShown,
  isDistanceQuestion,
  isZoneSet,
  missed,
  nameOf,
  oldOnNew,
  patternsIn,
  pool,
  progressKeyOf,
  shortPattern,
  zoneOf,
  zoneOfQuestion,
  type NameStyle,
} from '../services/trainer/items';
import { choicesFor, isRightChoice, rightChoice } from '../services/trainer/practice';
import { roadFindStep } from '../services/trainer/roadPractice';
import { cloneRound, newPracticeRound, type PracticeRound } from '../services/trainer/round';
import type { Outcome } from '../types/trainer';
import type { Rng } from '../utils/random';

/** How long a wrong answer stays red on the map. */
export const FLASH_MS = 650;

interface Options {
  ix: CountryIndex;
  settings: Settings;
  geometry: Geometry | null;
  progress: ProgressRecords;
  record: (key: string, missed: boolean) => void;
  /** A right answer on a retry; optional for callers that keep no progress. */
  retried?: (key: string) => void;
  rng?: Rng;
  now?: () => number;
}

const NOTHING: ReadonlySet<string> = new Set();

/**
 * The practice round: questions, answers, feedback and the map's reaction. Moving on by
 * itself after a right answer is an effect keyed to the question, so it never fires for a
 * question that is no longer on screen.
 */
export function usePractice({ ix, settings, geometry, progress, record, retried, rng = Math.random, now = Date.now }: Options) {
  const [round, setRound] = useState<PracticeRound | null>(null);
  /** A wrong answer, briefly red; `token` restarts the timer for the same item; `id` and `seq` say which question it belongs to. */
  const [flash, setFlash] = useState<{ unit: string; token: number; id: number; seq: number } | null>(null);
  const rounds = useRef(0);
  const flashes = useRef(0);
  const placed = geometry?.placed ?? NOTHING;

  /** Records the answer to the question on screen into `r` (a copy) and progress. */
  const finishItem = (r: PracticeRound, o: Outcome, s: Settings = settings) => {
    const u = r.current!;
    const key = progressKeyOf(ix, s.set, u);
    if (recordOutcome(r, u, o, missed(s, o), rng)) record(key, missed(s, o));
    else if (!missed(s, o)) retried?.(key);
  };

  /** `r` moved on to the next question (or to the results when none is left). */
  const advance = (r0: PracticeRound, s: Settings = settings): PracticeRound => {
    setFlash(null);
    const r = cloneRound(r0);
    r.pending = null;
    r.guess = null;
    if (!r.queue.length) {
      r.current = null;
      return r;
    }
    r.current = r.queue.shift()!;
    r.last = r.current;
    r.tries = 0;
    r.locked = false;
    r.waiting = false;
    r.wrong = [];
    r.feedback = null;
    r.hint = null;
    r.pulse = [];
    r.nudge = null;
    r.findStep = 'near';
    r.frameAt = null;
    r.decoys = [];
    r.shownAt = now();
    r.seq++;
    r.askBy =
      s.set === 'dep' && codesShown(ix) ? (s.ask === 'mix' ? (rng() < 0.5 ? 'num' : 'name') : s.ask) : 'name';
    if (s.kind === 'name') r.choices = choicesFor(ix, s, r.current, r.items, placed, rng);
    // Roads, find: the target's lookalikes lose their shields too, so it cannot be found by elimination.
    else if (s.set === 'road') r.decoys = pickRoadDecoys(ix.roadById[r.current], ix.roads, 3 + Math.floor(rng() * 3), rng);
    return r;
  };

  /** Starts a round of `list`, or of items picked by spaced repetition. */
  const start = (list?: string[], s: Settings = settings, records: ProgressRecords = progress) => {
    const size = s.size === 'all' ? 'all' : Number(s.size);
    const items = list || pickRound(pool(ix, s, placed), size, (u) => progressKeyOf(ix, s.set, u), records, now(), rng);
    rounds.current++;
    // A picked round keeps the picker's order (urgent items first); a given list is shuffled.
    setRound(advance(newPracticeRound(rounds.current, items, rng, !list), s));
  };

  const next = () => {
    if (!round) return;
    // A road revealed after three misses and continued with Next counts as missed.
    if (settings.set === 'road' && round.locked && round.current) {
      const r = cloneRound(round);
      finishItem(r, 3);
      setRound(advance(r));
      return;
    }
    setRound(advance(round));
  };

  const clear = useCallback(() => setRound(null), []);

  const flashUnit = (unit: string, r: PracticeRound) => {
    flashes.current++;
    setFlash({ unit, token: flashes.current, id: r.id, seq: r.seq });
  };

  /** A zone-set answer: right on try `o + 1`, or missed (3). */
  const zoneDone = (r0: PracticeRound, o: Outcome): PracticeRound => {
    const r = cloneRound(r0);
    const current = r.current!;
    finishItem(r, o);
    r.waiting = true;
    r.outcome = o;
    const zone = zoneOfQuestion(ix, current);
    const where =
      settings.set === 'tel'
        ? t('fb.zoneWhere', { zone: zone!, description: ix.phoneZoneById[zone!].description })
        : t('fb.areaWhere', { where: ix.patternById[ix.nameTownById[current]?.pattern ?? current].where });
    const verdict = o === 0 ? t('fb.correct') : o < 3 ? t('fb.tryN', { n: o + 1 }) + '.' : t('fb.missed');
    r.feedback = { text: verdict + ' ' + where, tone: o === 0 ? 'ok' : o < 3 ? 'mid' : 'no' };
    r.pending = o === 0 ? { action: 'next', ms: 1400 } : null;
    return r;
  };

  /**
   * A tap on the map in practice: `unit` is the item under it for the current set (or null),
   * `pt` the map point (for distance questions).
   */
  const click = (unit: string | null, pt: MapPoint) => {
    const r0 = round;
    if (!geometry || !r0 || !r0.current) return;
    const current = r0.current;
    const { set, kind } = settings;

    if (isZoneSet(set)) {
      if (kind === 'name') return;
      if (r0.waiting) {
        setRound(advance(r0));
        return;
      }
      if (!unit) return;
      if (zoneOf(ix, current).includes(unit)) {
        setRound(zoneDone(r0, r0.tries as Outcome));
        return;
      }
      const r = cloneRound(r0);
      r.tries++;
      flashUnit(unit, r);
      if (r.tries >= 3) {
        r.feedback = { text: t('fb.notThere'), tone: 'no' };
        r.pending = { action: 'reveal', ms: 660 };
        setRound(r);
        return;
      }
      const d = ix.departmentByCode[unit];
      const ps = patternsIn(ix, unit);
      r.feedback = {
        text:
          set === 'tel'
            ? t('fb.telWrong', { name: d.name, zone: ix.zoneOfDepartment[unit] })
            : ps.length
              ? t('fb.nomWrong', { name: d.name, patterns: ps.map((p) => shortPattern(p.label)).join(' / ') })
              : t('fb.nomWrongNone', { name: d.name }),
        tone: 'no',
      };
      setRound(r);
      return;
    }

    if (isDistanceQuestion(settings)) {
      if (r0.waiting) {
        setRound(advance(r0));
        return;
      }
      const [lat, lon] = geometry.projection.unproject(pt.x, pt.y);
      const target = ix.cityById[current] || ix.riverTownById[current];
      const km = haversineKm(lat, lon, target.lat, target.lon);
      const o = distanceOutcome(km, set === 'riv' ? RIVER_TOWN_DISTANCE_BANDS : CITY_DISTANCE_BANDS);
      const r = cloneRound(r0);
      finishItem(r, o);
      r.waiting = true;
      r.distanceKm = km;
      r.outcome = o;
      r.guess = pt;
      setRound(r);
      return;
    }

    if (!((kind === 'find' && set !== 'city') || kind === 'dot' || oldOnNew(settings))) return;
    if (!unit) return;
    if (r0.locked) {
      if (unit === current) {
        const r = cloneRound(r0);
        finishItem(r, 3);
        setRound(advance(r));
      }
      return;
    }
    const r = cloneRound(r0);
    if (unit === current) {
      const o = r.tries as Outcome;
      finishItem(r, o);
      r.feedback = { text: o === 0 ? t('fb.correct') : t('fb.tryN', { n: o + 1 }), tone: o === 0 ? 'ok' : 'mid' };
      r.current = null;
      r.pending = { action: 'next', ms: o === 0 ? 450 : 800 };
      setRound(r);
      return;
    }
    r.tries++;
    r.feedback = { text: t('fb.thats', { name: nameOf(ix, unit, 'full') }), tone: 'no' };
    flashUnit(unit, r);
    if (r.tries >= 3) {
      r.locked = true;
      r.feedback = { text: t('fb.blinking'), tone: 'no' };
    }
    setRound(r);
  };

  /** A tap on the map in a Roads find question (`resolveRoadTap`'s answer). */
  const tapRoad = (tap: RoadTap) => {
    if (!round || !round.current || settings.set !== 'road' || settings.kind !== 'find') return;
    const step = roadFindStep(ix, round, tap, now(), (r, o) => finishItem(r, o), { bandAt: bandCentre(round.current) });
    if (step.round === round) return;
    if (step.flash) flashUnit(step.flash, step.round);
    setRound(step.next ? advance(step.round) : step.round);
  };

  /** The centre of the departments a road crosses: where step 2 is framed after two near misses. */
  const bandCentre = (id: string): MapPoint | undefined => {
    const codes = ix.roadById[id]?.codes ?? [];
    const boxes = codes.map((c) => geometry?.boxes[c]).filter((b) => b !== undefined);
    if (!boxes.length) return undefined;
    const x0 = Math.min(...boxes.map((b) => b.x));
    const y0 = Math.min(...boxes.map((b) => b.y));
    const x1 = Math.max(...boxes.map((b) => b.x + b.w));
    const y1 = Math.max(...boxes.map((b) => b.y + b.h));
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2 };
  };

  /** Roads, find: the target is already drawn at the question's start view, so the road itself is asked (no near step). */
  const skipNear = () => {
    if (!round || !round.current || round.findStep !== 'near') return;
    setRound({ ...round, findStep: 'road' });
  };

  /** Roads, find: the "zoom in" nudge no longer applies (the target is drawn). */
  const clearNudge = () => {
    if (!round || round.nudge !== 'zoom') return;
    setRound({ ...round, nudge: null });
  };

  /** An answer option of a name-it question. */
  const choose = (u: string) => {
    const r0 = round;
    if (!r0 || !r0.current || r0.waiting) return;
    const how: NameStyle = settings.set === 'dep' || settings.set === 'tel' ? 'full' : '';
    const right = rightChoice(ix, settings, r0.current);
    const r = cloneRound(r0);
    if (isRightChoice(ix, settings, r0.current, u)) {
      const o = r.tries as Outcome;
      finishItem(r, o);
      r.waiting = true;
      r.feedback = {
        text: o === 0 ? t('fb.correct') : t('fb.rightOnTry', { n: o + 1 }),
        tone: o === 0 ? 'ok' : 'mid',
      };
      r.pending = { action: 'next', ms: o === 0 ? 500 : 900 };
      setRound(r);
      return;
    }
    r.tries++;
    r.wrong.push(u);
    if (r.tries >= 2) {
      finishItem(r, 3);
      r.waiting = true;
      r.feedback = { text: t('fb.itWas', { name: nameOf(ix, right, how) }), tone: 'no' };
      setRound(r);
      return;
    }
    r.feedback = { text: t('fb.not', { name: nameOf(ix, u, how) }), tone: 'no' };
    setRound(r);
  };

  const onPending = useEffectEvent((action: 'next' | 'reveal') => {
    if (!round) return;
    setRound(action === 'next' ? advance(round) : zoneDone(round, 3));
  });
  const pending = round?.pending;
  useEffect(() => {
    if (!pending) return;
    const id = setTimeout(() => onPending(pending.action), pending.ms);
    return () => clearTimeout(id);
  }, [round?.id, round?.seq, pending]);

  useEffect(() => {
    if (!flash) return;
    const id = setTimeout(() => setFlash(null), FLASH_MS);
    return () => clearTimeout(id);
  }, [flash]);

  // A wrong tap's red is dropped when the round moves on, so it never marks the next question's answer.
  const flashed = flash && flash.id === round?.id && flash.seq === round.seq ? flash.unit : null;

  return { round, flash: flashed, start, next, clear, click, tapRoad, skipNear, clearNudge, choose };
}
