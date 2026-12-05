import type { ReactNode } from 'react';
import { t } from '../../i18n';
import { CITY_DISTANCE_BANDS, RIVER_TOWN_DISTANCE_BANDS } from '../../services/practice/scoring';
import {
  depTerm,
  isDistanceQuestion,
  isGroupSet,
  isZoneSet,
  missed,
  nameOf,
  oldOnNew,
  pool,
  roadEnds,
  zoneOfQuestion,
  type NameStyle,
} from '../../services/trainer/items';
import { needsNextButton, rightChoice } from '../../services/trainer/practice';
import { medianSeconds, type Feedback } from '../../services/trainer/round';
import { Joiner, TipsCard } from './common';
import { ProgressFor } from './ProgressFor';
import { ShieldBadge } from './RoadCard';
import type { PanelProps } from './types';

/** The practice prompt card: the question, answer options, feedback; the results at the end. */
export function PracticePrompt(p: PanelProps) {
  const { ix, settings } = p;
  const r = p.round!;
  if (!r.current && !r.queue.length) return <RoundResults {...p} />;

  const { set, kind } = settings;
  const cur = (r.current || r.last)!;
  let heading = kind === 'find' || kind === 'dot' ? t('q.find') : kind === 'town' ? t('q.placeTown') : t('q.name');
  if (set === 'tel') heading = kind === 'find' ? t('q.telFind', { term: depTerm(ix) }) : t('q.telName');
  if (set === 'nom') heading = kind === 'find' ? t('q.nomFind') : kind === 'town' ? t('q.nomTown') : t('q.nomName');
  if (oldOnNew(settings)) heading = t('q.find');

  let target: ReactNode;
  let sub: string;
  const road = set === 'road' ? ix.roadById[cur] : undefined;
  if (road) {
    if (kind === 'find') {
      heading = t('q.roadFind');
      target = <ShieldBadge ix={ix} road={road} />;
      sub =
        r.nudge === 'none'
          ? t('sub.tapRoad')
          : r.nudge === 'zoom'
            ? t('sub.roadZoom')
            : r.findStep === 'near'
              ? t('sub.roadNear')
              : t('sub.roadFind');
    } else {
      heading = t('q.roadName');
      target = t('target.pinkRoad');
      sub = r.waiting
        ? t('sub.roadIs', { ref: road.ref, ends: roadEnds(ix, road) })
        : p.touchOnly
          ? t('sub.pickRoadTouch')
          : t('sub.pickRoad', { count: r.choices?.length ?? 5 });
    }
  } else if (oldOnNew(settings)) {
    target = nameOf(ix, cur);
    sub = t('sub.oldOnNew', { term: ix.copy.departmentTerm.one });
  } else if ((kind === 'find' || kind === 'dot') && !isZoneSet(set)) {
    target = set === 'dep' ? nameOf(ix, cur, r.askBy) : nameOf(ix, cur);
    sub =
      set === 'city'
        ? kind === 'dot'
          ? t('sub.dot')
          : t('sub.city')
        : set === 'riv'
          ? t('sub.river')
          : set === 'dep' && r.askBy === 'num'
            ? (ix.copy.codeLabel ?? t('sub.codeNumber', { term: ix.copy.departmentTerm.one }))
            : '';
  } else if (set === 'tel') {
    target = kind === 'find' ? zoneOfQuestion(ix, cur) : t('target.blueTerm', { term: depTerm(ix) });
    sub =
      kind === 'find'
        ? t('sub.telFind', { term: depTerm(ix) })
        : p.touchOnly
          ? t('sub.pickZoneTouch')
          : t('sub.pickZone', { count: r.choices?.length ?? 5 });
  } else if (set === 'nom') {
    if (kind === 'find') {
      target = ix.patternById[cur].label;
      sub = t('sub.nomFind', { term: depTerm(ix) });
    } else if (kind === 'town') {
      const town = ix.nameTownById[cur];
      target = town.name;
      sub = r.waiting ? t('sub.pattern', { label: ix.patternById[town.pattern].label }) : t('sub.nomTown');
    } else {
      target = t('target.blueArea');
      sub = p.touchOnly ? t('sub.pickEndingTouch') : t('sub.pickEnding');
    }
  } else if (kind === 'town') {
    const town = ix.riverTownById[cur];
    target = <Joiner name={town.name} />;
    sub = r.waiting
      ? t('sub.onRivers', {
          rivers: town.rivers.map((id) => ix.riverById[id].name).join(t('list.and')),
          count: town.rivers.length,
        })
      : t('sub.riverTown');
  } else {
    target =
      set === 'city'
        ? t('target.blueDot')
        : isGroupSet(set)
          ? t('target.blueTerm', { term: (ix.copy.regionTerm?.one ?? '').toLowerCase() })
          : set === 'riv'
            ? t('target.pinkRiver')
            : t('target.blueTerm', { term: depTerm(ix) });
    sub = p.touchOnly ? t('sub.pickAnswerTouch') : t('sub.pickAnswer');
  }

  const feedback: Feedback | null =
    r.feedback ||
    (isDistanceQuestion(settings) && r.waiting
      ? {
          text: t(`fb.distance${r.outcome}`, { km: Math.round(r.distanceKm) }),
          tone: (['ok', 'ok', 'mid', 'no'] as const)[r.outcome],
        }
      : null);

  // Zones named after their region (Peru) would give the answer away, so show codes only.
  const how: NameStyle = set === 'dep' ? r.askBy : set === 'tel' && ix.phoneZones.length <= 5 ? 'full' : '';
  const right = rightChoice(ix, settings, cur);
  return (
    <>
      <p className="k">{heading}</p>
      <p className="target">
        {target}
        {sub && <small>{sub}</small>}
        {road && kind === 'name' && !r.waiting && (
          <span className="sr">{t('sub.roadNameRoute', { ends: roadEnds(ix, road) })}</span>
        )}
      </p>
      {kind === 'name' && r.choices && (
        <div className="choices">
          {r.choices.map((u, i) => (
            <button
              key={u}
              data-u={u}
              className={r.waiting && u === right ? 'ok' : r.wrong.includes(u) ? 'no' : ''}
              onClick={() => p.onChoose(u)}
            >
              <b>{i + 1}</b>
              {nameOf(ix, u, how)}
            </button>
          ))}
        </div>
      )}
      <p className={`fb ${feedback ? feedback.tone : ''}${road ? ' road' : ''}`}>{feedback ? feedback.text : ''}</p>
      {road && r.hint && (
        <p className="rhint">
          <b>{t('hint.label')}</b>
          {' ' + r.hint}
        </p>
      )}
      {needsNextButton(settings, r) && (
        <div className="row">
          <button className="btn pri" id="nextBtn" onClick={p.onNext}>
            {t('next') + ' '}<kbd>Enter</kbd>
          </button>
        </div>
      )}
    </>
  );
}

/** The end of a round: score, the items to review, and what next. */
function RoundResults(p: PanelProps) {
  const { ix, settings } = p;
  const r = p.round!;
  const total = r.items.length;
  const pct = Math.round((100 * r.score) / total);
  const misses = r.items.filter((u) => missed(settings, r.first[u]));
  const st = p.stats(pool(ix, settings, p.placed));
  return (
    <>
      <p className="k">{t('round.complete')}</p>
      <p className="target">
        {`${r.score} / ${total}`}
        <small>{t('round.firstTime', { pct })}</small>
      </p>
      {r.times.length > 0 && <p className="hint">{t('stats.medianFind', { s: medianSeconds(r.times) })}</p>}
      {misses.length ? (
        <>
          <p className="k" style={{ marginTop: 10 }}>
            {t('round.toReview', { count: misses.length })}
          </p>
          <div className="missed chips">
            {misses.map((u) => (
              <span key={u}>{nameOf(ix, u, 'full')}</span>
            ))}
          </div>
        </>
      ) : (
        <p className="fb ok">{t('round.perfect')}</p>
      )}
      <div className="row">
        {misses.length > 0 && (
          <button className="btn pri" id="rm" onClick={() => p.onPractiseMissed(misses)}>
            {t('round.practiseMissed')}
          </button>
        )}
        <button className="btn" id="nr" onClick={p.onNewRound}>
          {st.due ? t('round.nextDue', { count: st.due }) : t('round.next')}
        </button>
      </div>
    </>
  );
}

/** Below the prompt in practice: this round's stats, the colour legend, progress and tips. */
export function PracticeMore(p: PanelProps) {
  const { settings } = p;
  const r = p.round!;
  const total = r.items.length;
  const done = Object.keys(r.first).length;
  const bandsHint =
    settings.set === 'city' && settings.kind === 'find'
      ? t('stats.bands', { right: CITY_DISTANCE_BANDS[0], close: CITY_DISTANCE_BANDS[1] })
      : settings.kind === 'town' && settings.set === 'riv'
        ? t('stats.bands', { right: RIVER_TOWN_DISTANCE_BANDS[0], close: RIVER_TOWN_DISTANCE_BANDS[1] })
        : '';
  return (
    <>
      <div className="card">
        <p className="k">{t('stats.thisRound')}</p>
        <div className="prog">
          <i style={{ width: `${(100 * done) / total}%` }}></i>
        </div>
        <div className="stats">
          <span>{t('stats.seen', { done, total })}</span>
          <span>{t('stats.firstTime', { count: r.score })}</span>
        </div>
        <div className="legend">
          <span>
            <i style={{ background: 'var(--ok)' }}></i>
            {t('legend.first')}
          </span>
          <span>
            <i style={{ background: 'var(--y)' }}></i>
            {t('legend.second')}
          </span>
          <span>
            <i style={{ background: 'var(--or)' }}></i>
            {t('legend.third')}
          </span>
          <span>
            <i style={{ background: 'var(--red)' }}></i>
            {t('legend.missed')}
          </span>
        </div>
        <p className="hint">
          {`${t('stats.hint')} ${bandsHint}`}
        </p>
        <div className="row">
          <button className="btn" id="rs" onClick={p.onRestart}>
            {t('stats.restart')}
          </button>
        </div>
        <ProgressFor {...p} />
      </div>
      <TipsCard ix={p.ix} set={settings.set} />
    </>
  );
}
