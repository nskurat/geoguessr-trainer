import type { ReactNode } from 'react';
import { t } from '../../i18n';
import { CITY_DISTANCE_BANDS, RIVER_TOWN_DISTANCE_BANDS } from '../../services/practice/scoring';
import {
  depTerm,
  isDistanceQuestion,
  isGroupSet,
  isCueSet,
  isMetaSet,
  isLandSet,
  isZoneSet,
  missed,
  nameOf,
  oldOnNew,
  pool,
  zoneOfQuestion,
  codeOfItem,
  postcodes,
  exactQuiz,
  nameWithSign,
  signQuiz,
  type NameStyle,
} from '../../services/trainer/items';
import { needsNextButton, rightChoice } from '../../services/trainer/practice';
import type { Feedback } from '../../services/trainer/round';
import { Joiner, TipsCard } from './common';
import { CuePhoto, CuePhotos } from './Cues';
import { MetaCompare } from './Meta';
import { photoAt } from '../../services/trainer/photos';
import { sampleAt, SignBox, SignTile } from './Signs';
import type { MessageKey } from '../../i18n/en';
import { ProgressFor } from './ProgressFor';
import type { PanelProps } from './types';

/** Where the asked code stands on a sign: "P.O. Box 123-<b>201</b>00"; nothing without an example in the data. */
function codeExample(example: string | undefined, code: string): ReactNode {
  if (!example) return '';
  const [before, after] = example.split('{code}');
  return (
    <>
      {before}<b>{code}</b>{after}
    </>
  );
}

/** The practice prompt card: the question, answer options, feedback; the results at the end. */
export function PracticePrompt(p: PanelProps) {
  const { ix, settings } = p;
  const r = p.round!;
  if (!r.current && !r.queue.length) return <RoundResults {...p} />;

  const { set, kind } = settings;
  const cur = (r.current || r.last)!;
  let heading = kind === 'find' || kind === 'dot' ? t('q.find') : kind === 'town' ? t('q.placeTown') : t('q.name');
  const exact = exactQuiz(ix, settings);
  if (set === 'tel') heading = kind === 'find' ? t('q.telFind', { term: depTerm(ix) }) : t('q.telName');
  if (exact) heading = kind === 'find' ? t(postcodes(ix) ? 'q.postFind' : 'q.codeFind') : t(postcodes(ix) ? 'q.postName' : 'q.codeName');
  if (set === 'nom') heading = kind === 'find' ? t('q.nomFind') : kind === 'town' ? t('q.nomTown') : t('q.nomName');
  if (set === 'vis') heading = kind === 'find' ? t('q.visFind') : t('q.visName');
  if (isMetaSet(set)) heading = kind === 'find' ? t('q.metaFind') : t('q.metaName');
  if (set === 'scr') heading = kind === 'find' ? t('q.scrFind') : t('q.scrName');
  if (set === 'land') heading = kind === 'find' ? t('q.landFind') : t('q.landName');
  if (oldOnNew(settings)) heading = t('q.find');
  const signs = signQuiz(ix, settings);
  if (signs) heading = ix.copy.signs![kind === 'name' ? 'name' : 'find'];
  /** Sign names: answered (or missed three times), so the name shows in both scripts. */
  const read = signs && (!r.current || r.locked || r.waiting);

  let target: ReactNode;
  let sub: ReactNode;
  /** Visual cues: the photo (or the cue's description) under the question. */
  let picture: ReactNode = null;
  if (signs && kind !== 'name') {
    // The space before the answer keeps the card's height.
    target = read ? nameOf(ix, cur) : '\u00a0';
    picture = (
      <div className="prompt-sign">
        <div className="sign">
          <span className="sign-line" lang={ix.country.signLang}>
            {ix.departmentByCode[cur].signName}
          </span>
        </div>
      </div>
    );
  } else if (isCueSet(set)) {
    const cue = ix.cueById[cur];
    if (kind === 'find') {
      // The name would give the answer away: the category until it is answered.
      // The name would give the answer away: the category until it is answered (scripts: nothing,
      // as the family heading names the region).
      target = r.waiting ? cue.name : cue.samples ? '' : t(`cat.${cue.category}` as MessageKey);
      sub = isMetaSet(set) ? t('sub.metaFind') : t(cue.samples ? 'sub.scrFind' : 'sub.visFind', { term: depTerm(ix) });
      picture = cue.samples ? (
        <div className="prompt-sign">
          <SignBox key={r.seq} samples={cue.samples} start={r.sample} reveal={r.waiting} stepper={false} />
        </div>
      ) : cue.photos.length ? (
        <div className="prompt-photo">
          {/* One of the item's photos, another each time it is asked (docs/specs/country-meta.md §10.1). */}
          <CuePhotos key={cue.id} photos={[photoAt(cue.photos, r.seq)]} alt={cue.alt} linkFile={r.waiting} />
        </div>
      ) : (
        <p className="look">{cue.look}</p>
      );
      // A wrong tap: the tapped country's own item of the category beside the question's photo.
      if (isMetaSet(set) && r.tapped && !r.waiting)
        picture = (
          <div className="meta-pair">
            {picture}
            <MetaCompare ix={ix} tapped={r.tapped} category={cue.category} />
          </div>
        );
    } else {
      target =
        r.waiting && r.focus
          ? ix.departmentByCode[r.focus].name
          : isMetaSet(set)
            ? t('target.metaCountry')
            : t('target.blueTerm', { term: depTerm(ix) });
      sub = set === 'scr'
        ? p.touchOnly ? t('sub.scrNameTouch') : t('sub.scrName')
        : p.touchOnly ? t('sub.visNameTouch') : t('sub.visName');
    }
  } else if (oldOnNew(settings)) {
    target = nameOf(ix, cur);
    sub = t('sub.oldOnNew', { term: ix.copy.departmentTerm.one });
  } else if (isLandSet(set)) {
    if (kind === 'find') {
      target = nameOf(ix, cur);
      sub = t('sub.landFind');
    } else {
      target = t('target.landDot');
      sub = r.waiting ? '' : p.touchOnly ? t('sub.pickZoneTouch') : t('sub.pickZone', { count: r.choices?.length ?? 3 });
    }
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
    target = kind !== 'find' ? t('target.blueTerm', { term: depTerm(ix) }) : exact ? codeOfItem(cur) : zoneOfQuestion(ix, cur);
    sub =
      kind === 'find'
        ? exact
          ? codeExample(ix.country.phone.codeExample, codeOfItem(cur)!)
          : t('sub.telFind', { term: depTerm(ix) })
        : exact
          ? p.touchOnly
            ? t('sub.pickAnswerTouch')
            : t('sub.pickAnswer')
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
      sub = p.touchOnly ? t('sub.pickNamePartTouch') : t('sub.pickNamePart');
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
            : read
              ? nameOf(ix, cur)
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
  const right = rightChoice(ix, settings, cur, r.sample);
  return (
    <>
      <p className="k">{heading}</p>
      {picture}
      <p className="target">
        {target}
        {sub && <small>{sub}</small>}
      </p>
      {isCueSet(set) && kind === 'name' && !tilesBelowMap(p) && <TileChoices {...p} />}
      {kind === 'name' && !isCueSet(set) && r.choices && (
        <div className={signs ? 'choices signs' : 'choices'}>
          {r.choices.map((u, i) => (
            <button
              key={u}
              data-u={u}
              className={r.waiting && u === right ? 'ok' : r.wrong.includes(u) ? 'no' : ''}
              onClick={() => p.onChoose(u)}
            >
              <b>{i + 1}</b>
              {signs ? (
                <span>
                  <span className="sign-name" lang={ix.country.signLang}>
                    {ix.departmentByCode[u].signName}
                  </span>
                  {(read || r.wrong.includes(u)) && <small>{nameOf(ix, u)}</small>}
                </span>
              ) : (
                nameOf(ix, u, how)
              )}
            </button>
          ))}
        </div>
      )}
      <p className={`fb ${feedback ? feedback.tone : ''}`} role="status" aria-live="polite">{feedback ? feedback.text : ''}</p>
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

/**
 * Photo answers (`vis` and `meta` "… → photo") sit in their own row under the map, where they are
 * wide enough to see what is in them (docs/specs/visual-cues.md §4). Sign tiles stay in the prompt.
 */
export function tilesBelowMap({ ix, settings, round: r }: Pick<PanelProps, 'ix' | 'settings' | 'round'>): boolean {
  return (
    !!r?.choices?.length &&
    isCueSet(settings.set) &&
    settings.kind === 'name' &&
    !ix.cueById[r.choices[0]]?.samples
  );
}

/** The answer tiles of a cue set's `name` question: photos, or sign plates; keys 1–4. */
export function TileChoices(p: PanelProps) {
  const { ix, settings } = p;
  const r = p.round!;
  const right = rightChoice(ix, settings, (r.current || r.last)!);
  return (
    <div className="choices tiles">
      {r.choices!.map((u, i) => {
        const cue = ix.cueById[u];
        const cls = r.waiting && u === right ? 'ok' : r.wrong.includes(u) ? 'no' : '';
        // The item's photos take turns, question by question (docs/specs/country-meta.md §10.1).
        const photo = cue.photos.length ? photoAt(cue.photos, r.seq) : undefined;
        return (
          <div key={u} className={'tile ' + cls} data-u={u}>
            {cue.samples ? (
              <SignTile sample={sampleAt(cue.samples, r.sample + i)} n={i + 1} onClick={() => p.onChoose(u)} />
            ) : (
              <CuePhoto
                photo={photo!}
                alt={cue.alt}
                size="card"
                className={photo?.diagram ? 'diagram' : undefined}
                onClick={() => p.onChoose(u)}
                label={`${i + 1}: ${cue.alt}`}
                answers
              />
            )}
            <b className="tile-n" aria-hidden="true">
              {i + 1}
            </b>
            {r.waiting && <span className="tile-cap">{cue.name}</span>}
          </div>
        );
      })}
    </div>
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
      {misses.length ? (
        <>
          <p className="k" style={{ marginTop: 10 }}>
            {t('round.toReview', { count: misses.length })}
          </p>
          <div className="missed chips">
            {misses.map((u) => (
              <span key={u}>{signQuiz(ix, settings) ? nameWithSign(ix, u) : nameOf(ix, u, 'full')}</span>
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
