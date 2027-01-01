import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { t } from '../i18n';
import type { MessageKey } from '../i18n/en';
import type { CountryIndex } from '../services/country/countryIndex';
import { haversineKm } from '../services/geo/projection';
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
  compareItem,
  cuesIn,
  isDistanceQuestion,
  isCueSet,
  isLandSet,
  isZoneSet,
  missed,
  nameOf,
  nameWithSign,
  oldOnNew,
  patternsIn,
  pool,
  progressKeyOf,
  shortPattern,
  signQuiz,
  zoneOf,
  zoneOfQuestion,
  codeOfItem,
  codeWithTown,
  type NameStyle,
} from '../services/trainer/items';
import { exampleIdOf, zoneIdOf } from '../services/trainer/landscape';
import { choicesFor, cueFocus, rightChoice } from '../services/trainer/practice';
import { cloneRound, newPracticeRound, type PracticeRound } from '../services/trainer/round';
import type { Outcome } from '../types/trainer';
import type { Rng } from '../utils/random';

/** How long a wrong answer stays red on the map. */
export const FLASH_MS = 650;
/** Sign names: how long a right answer stays, to read the name in both scripts. */
const SIGN_MS = 1400;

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
  const signs = signQuiz(ix, settings);

  /** Records the answer to the question on screen into `r` (a copy) and progress. */
  const finishItem = (r: PracticeRound, o: Outcome, s: Settings = settings) => {
    const u = r.current!;
    const key = progressKeyOf(ix, s.set, u, signQuiz(ix, s));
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
    r.tapped = null;
    r.feedback = null;
    r.seq++;
    r.askBy =
      s.set === 'dep' && codesShown(ix) ? (s.ask === 'mix' ? (rng() < 0.5 ? 'num' : 'name') : s.ask) : 'name';
    r.focus = isCueSet(s.set) && s.kind === 'name' ? cueFocus(ix, r.current, rng) : null;
    // Scripts: which sign line each item shows in this question (docs/specs/scripts.md §2).
    r.sample = Math.floor(rng() * 1000);
    if (s.kind === 'name') r.choices = choicesFor(ix, s, r.current, r.items, placed, rng, r.focus ?? undefined, r.sample);
    return r;
  };

  /** Starts a round of `list`, or of items picked by spaced repetition. */
  const start = (list?: string[], s: Settings = settings, records: ProgressRecords = progress) => {
    const size = s.size === 'all' ? 'all' : Number(s.size);
    const items = list || pickRound(pool(ix, s, placed), size, (u) => progressKeyOf(ix, s.set, u, signQuiz(ix, s)), records, now(), rng);
    rounds.current++;
    // A picked round keeps the picker's order (urgent items first); a given list is shuffled.
    setRound(advance(newPracticeRound(rounds.current, items, rng, !list), s));
  };

  const next = () => {
    if (round) setRound(advance(round));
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
    const code = codeOfItem(current);
    const where = code
      ? t('fb.codeWhere', {
          code: codeWithTown(ix, code),
          names: ix.departmentsOfCode[code].map((d) => ix.departmentByCode[d].name).join(t('list.and')),
        })
      : settings.set === 'tel'
        ? t('fb.zoneWhere', { zone: zone!, description: ix.phoneZoneById[zone!].description })
        : isCueSet(settings.set)
          ? t('fb.cueWas', { name: ix.cueById[current].name })
          : t('fb.areaWhere', { where: ix.patternById[ix.nameTownById[current]?.pattern ?? current].where });
    const verdict = o === 0 ? t('fb.correct') : o < 3 ? t('fb.tryN', { n: o + 1 }) + '.' : t('fb.missed');
    r.feedback = { text: verdict + ' ' + where, tone: o === 0 ? 'ok' : o < 3 ? 'mid' : 'no' };
    r.pending = o === 0 ? { action: 'next', ms: 1400 } : null;
    return r;
  };

  /** A find-the-zone answer (landscape set): right on try `o + 1`, or missed (3). */
  const landDone = (r0: PracticeRound, o: Outcome): PracticeRound => {
    const r = cloneRound(r0);
    finishItem(r, o);
    r.waiting = true;
    r.outcome = o;
    const verdict = o === 0 ? t('fb.correct') : o < 3 ? t('fb.tryN', { n: o + 1 }) + '.' : t('fb.missed');
    // The zone is the question's target and now shows on the map: the verdict is enough.
    r.feedback = { text: verdict, tone: o === 0 ? 'ok' : o < 3 ? 'mid' : 'no' };
    r.pending = o === 0 ? { action: 'next', ms: 1400 } : null;
    return r;
  };

  /** "Place: why it is this zone" for a landscape example, after the answer. */
  const placeNote = (u: string): string => {
    const e = ix.landExampleById[exampleIdOf(u) ?? ''];
    return e ? ' ' + t('fb.landPlace', { place: e.name, why: e.why }) : '';
  };
  /** A verdict followed by a place note ends its sentence first ("Right, on try 2. Lima: …"). */
  const withNote = (verdict: string, u: string): string => {
    const note = placeNote(u);
    return note && !/[.!?]$/.test(verdict) ? verdict + '.' + note : verdict + note;
  };

  /**
   * A tap on the map in practice: `unit` is the item under it for the current set (or null),
   * `pt` the map point (for distance questions). `neutral`: a landscape tap too near a border
   * or outside every zone, which counts as nothing.
   */
  const click = (unit: string | null, pt: MapPoint, neutral = false) => {
    const r0 = round;
    if (!geometry || !r0 || !r0.current) return;
    const current = r0.current;
    const { set, kind } = settings;

    if (isLandSet(set)) {
      if (kind !== 'find') return;
      if (r0.waiting) {
        setRound(advance(r0));
        return;
      }
      if (neutral || !unit) {
        if (!neutral) return;
        const r = cloneRound(r0);
        r.feedback = { text: t('fb.landInside'), tone: 'mid' };
        setRound(r);
        return;
      }
      const tapped = zoneIdOf(unit);
      if (!tapped) return;
      if (tapped === zoneIdOf(current)) {
        setRound(landDone(r0, r0.tries as Outcome));
        return;
      }
      const r = cloneRound(r0);
      r.tries++;
      flashUnit('g:' + tapped, r);
      if (r.tries >= 3) {
        r.feedback = { text: t('fb.notThere'), tone: 'no' };
        r.pending = { action: 'reveal', ms: 660 };
        setRound(r);
        return;
      }
      r.feedback = { text: t('fb.landWrong', { zone: nameOf(ix, 'g:' + tapped) }), tone: 'no' };
      setRound(r);
      return;
    }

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
      // A code used only at this department's edge: no try spent (docs/specs/codes-only.md).
      if (ix.alsoOfCode[codeOfItem(current) ?? '']?.includes(unit)) {
        const r = cloneRound(r0);
        r.feedback = { text: t('fb.codeAlso', { name: ix.departmentByCode[unit].name }), tone: 'hint' };
        setRound(r);
        return;
      }
      // A cue seen "too" here: not wrong, not the answer; no try spent.
      if (isCueSet(set) && ix.cueById[current].also.includes(unit)) {
        const r = cloneRound(r0);
        r.feedback = {
          text: t(set === 'scr' ? 'fb.scrAlso' : set === 'meta' ? 'fb.metaAlso' : 'fb.visAlso', {
            name: ix.departmentByCode[unit].name,
          }),
          tone: 'hint',
        };
        setRound(r);
        return;
      }
      const r = cloneRound(r0);
      r.tries++;
      flashUnit(unit, r);
      if (set === 'meta') r.tapped = unit;
      if (r.tries >= 3) {
        r.feedback = { text: t('fb.notThere'), tone: 'no' };
        r.pending = { action: 'reveal', ms: 660 };
        setRound(r);
        return;
      }
      const d = ix.departmentByCode[unit];
      if (set === 'meta') {
        const category = ix.cueById[current].category;
        r.feedback = {
          text: compareItem(ix, unit, category)
            ? t('fb.metaWrong', { name: d.name })
            : t('fb.metaWrongNone', { name: d.name, category: t(`cat.${category}` as MessageKey) }),
          tone: 'no',
        };
        setRound(r);
        return;
      }
      const ps = patternsIn(ix, unit);
      const cs = isCueSet(set) ? cuesIn(ix, unit).filter((c) => c.role === 'core') : [];
      r.feedback = {
        text:
          set === 'tel' && codeOfItem(current)
            ? t('fb.codeWrong', { name: d.name, codes: (ix.codesOfDepartment[unit] ?? []).join(', ') })
            : set === 'tel'
            ? t('fb.telWrong', { name: d.name, zone: ix.zoneOfDepartment[unit] })
            : isCueSet(set)
              ? cs.length
                ? t(set === 'scr' ? 'fb.scrWrong' : 'fb.visWrong', { name: d.name, cues: cs.map((c) => c.cue.name).join(' / ') })
                : t(set === 'scr' ? 'fb.scrWrongNone' : 'fb.visWrongNone', { name: d.name })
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
      r.pending = { action: 'next', ms: signs ? SIGN_MS : o === 0 ? 450 : 800 };
      setRound(r);
      return;
    }
    r.tries++;
    r.feedback = { text: t('fb.thats', { name: signs ? nameWithSign(ix, unit) : nameOf(ix, unit, 'full') }), tone: 'no' };
    flashUnit(unit, r);
    if (r.tries >= 3) {
      r.locked = true;
      r.feedback = { text: t('fb.blinking'), tone: 'no' };
    }
    setRound(r);
  };

  /** An answer option of a name-it question. */
  const choose = (u: string) => {
    const r0 = round;
    if (!r0 || !r0.current || r0.waiting) return;
    const how: NameStyle = settings.set === 'dep' || settings.set === 'tel' ? 'full' : '';
    const right = rightChoice(ix, settings, r0.current, r0.sample);
    const r = cloneRound(r0);
    if (u === right) {
      const o = r.tries as Outcome;
      finishItem(r, o);
      r.waiting = true;
      r.outcome = o;
      r.feedback = {
        text: withNote(o === 0 ? t('fb.correct') : t('fb.rightOnTry', { n: o + 1 }), r0.current),
        tone: o === 0 ? 'ok' : 'mid',
      };
      // A landscape place's note stays until Next (`needsNextButton`).
      r.pending = isLandSet(settings.set) ? null : { action: 'next', ms: signs ? SIGN_MS : o === 0 ? 500 : 900 };
      setRound(r);
      return;
    }
    r.tries++;
    r.wrong.push(u);
    if (r.tries >= 2) {
      finishItem(r, 3);
      r.waiting = true;
      r.outcome = 3;
      r.feedback = { text: withNote(t('fb.itWas', { name: nameOf(ix, right, how) }), r0.current), tone: 'no' };
      setRound(r);
      return;
    }
    r.feedback = { text: t('fb.not', { name: nameOf(ix, u, how) }), tone: 'no' };
    setRound(r);
  };

  const onPending = useEffectEvent((action: 'next' | 'reveal') => {
    if (!round) return;
    setRound(
      action === 'next' ? advance(round) : isLandSet(settings.set) ? landDone(round, 3) : zoneDone(round, 3),
    );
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

  return { round, flash: flashed, start, next, clear, click, choose };
}
