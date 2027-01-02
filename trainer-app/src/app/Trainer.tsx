import { useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ControlBar, type FilterKey } from '../components/ControlBar';
import { Header } from '../components/Header';
import { MapView, type ScreenPoint, type Tip, type TipCue } from '../components/map/MapView';
import { LearnDetail } from '../components/panel/InfoCard';
import { LearnPrompt } from '../components/panel/LearnPanel';
import { PracticeMore, PracticePrompt, TileChoices, tilesBelowMap } from '../components/panel/PracticePanel';
import type { PanelProps } from '../components/panel/types';
import { isWorld } from '../data/countries';
import { t } from '../i18n';
import { metaView, scriptView, successorView, type CountryIndex } from '../services/country/countryIndex';
import type { Settings } from '../services/practice/settings';
import type { TrainerStorage } from '../services/storage/trainerStorage';
import { buildGeometry, landGroups, parseViewBox, type Box, type Geometry } from '../services/trainer/geometry';
import { resolveTouch, unitsNear } from '../services/trainer/hitArea';
import { cuesIn, isCueSet, isLandSet, isMetaSet, progressKeyOf, scopeCodes, signQuiz, tipText, unitFromHit } from '../services/trainer/items';
import { landTap, zoneItem, zonesAt } from '../services/trainer/landscape';
import { photoUrl } from '../services/trainer/photos';
import { placeTip } from '../services/trainer/tipPlacement';
import { cityStyle } from '../services/trainer/mapLabels';
import { learnSelection, type MapState } from '../services/trainer/mapState';
import { needsNextButton } from '../services/trainer/practice';
import { fitDepartments, fitRiver, nearestWithin } from '../services/trainer/view';
import { useLanguage } from '../state/LanguageContext';
import { useAnchoredMap } from '../state/useAnchoredMap';
import { useMapView } from '../state/useMapView';
import { usePractice } from '../state/usePractice';
import { useProgress } from '../state/useProgress';
import { useSettings } from '../state/useSettings';

interface Props {
  ix: CountryIndex;
  storage: TrainerStorage;
  /** The country and language pickers, shown in the header. */
  prefs: ReactNode;
}

/** Touch-only devices have no keyboard shortcuts to advertise. */
const touchOnly = () =>
  typeof matchMedia === 'function' && matchMedia('(hover: none) and (pointer: coarse)').matches;

/**
 * On narrow screens the prompt sits above the map; bring both into view when a question
 * starts, unless they already are.
 */
function keepQuizInView(): void {
  if (typeof matchMedia !== 'function' || !matchMedia('(max-width: 880px)').matches) return;
  const prompt = document.querySelector('#prompt')!.getBoundingClientRect();
  const map = document.querySelector('#box')!.getBoundingClientRect();
  if (prompt.top >= 0 && map.bottom <= window.innerHeight) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: window.scrollY + prompt.top - 8, behavior: reduce ? 'auto' : 'smooth' });
}

/**
 * Learn: after a pick, bring the details below the map into view without losing the map: scroll so
 * the map's top meets the screen's top (the whole map stays visible, the details' upper part shows
 * under it), and only when the details' top is not already well in view (docs/specs/learn-layout.md).
 */
function revealDetail(): void {
  const detail = document.querySelector('#detail');
  const map = document.querySelector('#box');
  if (!detail || !map) return;
  const top = detail.getBoundingClientRect().top;
  if (top >= 0 && top <= window.innerHeight - 200) return;
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: window.scrollY + map.getBoundingClientRect().top - 8, behavior: reduce ? 'auto' : 'smooth' });
}

/** Learn and practice for one country: the header's study sets, the control bar, the map and the panel. */
export function Trainer({ ix: base, storage, prefs }: Props) {
  const { lang } = useLanguage();
  const { country } = base;
  const valid = useMemo(
    () => ({
      regionKeys: (country.regions ?? []).map((r) => r.key),
      riverIds: country.rivers.rivers.map((r) => r.id),
      sets: country.sets,
      relief: !!country.relief,
    }),
    [country],
  );
  const { settings, update } = useSettings(storage, valid);
  // The successors set reuses the regions' code paths on a view of the index (docs/specs/successors.md);
  // the header and the control bar (Area filter) keep the real index.
  const successorSet = settings.set === 'suc';
  // The scripts set likewise runs on the visual cues' code paths, with the scripts as cues (docs/specs/scripts.md §10).
  const scriptSet = settings.set === 'scr';
  // Country meta (the world page) likewise, with its items as cues (docs/specs/country-meta.md §6).
  const metaSet = isMetaSet(settings.set);
  const ix = useMemo(
    () => (successorSet ? successorView(base) : scriptSet ? scriptView(base) : metaSet ? metaView(base) : base),
    [base, successorSet, scriptSet, metaSet],
  );
  const { progress, record, retried, resetSet, stats } = useProgress(storage);

  const groups = useMemo(
    () => landGroups(country, successorSet ? country.successors : country.regions),
    [country, successorSet],
  );
  const [boxes, setBoxes] = useState<Record<string, Box> | null>(null);
  const geometry = useMemo(() => (boxes ? buildGeometry(ix, boxes) : null), [ix, boxes]);
  const full = useMemo(() => parseViewBox(country.outline.viewBox), [country]);
  const mapView = useMapView(full);
  const practice = usePractice({ ix, settings, geometry, progress, record, retried });
  const { round } = practice;

  const [picked, setPicked] = useState<string | null>(null);
  // A pick (from the panel or a tap on the map) asks for the details to be shown; done after the render.
  const [revealAsked, setRevealAsked] = useState(0);
  useEffect(() => {
    if (revealAsked) revealDetail();
  }, [revealAsked]);
  const selected = learnSelection(ix, settings, picked);
  const [hovered, setHovered] = useState<string | null>(null);
  /** The tooltip, in the language it was written in; `hideAfter` ms for taps. */
  const [tip, setTip] = useState<(Tip & { lang: string; hideAfter?: number }) | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const mapState: MapState = useMemo(
    () => ({ ix, settings, round, selected, z: mapView.z }),
    [ix, settings, round, selected, mapView.z],
  );

  useEffect(() => {
    document.title = isWorld(country.id)
      ? t('app.worldTitle', { country: ix.copy.countryName })
      : t('app.title', { country: ix.copy.countryName });
  }, [ix, country.id]);

  useEffect(() => {
    if (!tip?.hideAfter) return;
    const id = setTimeout(() => setTip(null), tip.hideAfter);
    return () => clearTimeout(id);
  }, [tip]);

  /** Shows the Area filter's region, or the chosen river, or the whole country. */
  const zoomView = (s: Settings = settings) => {
    if (!geometry) return;
    const { river } = s;
    if (s.set === 'riv' && river !== 'all' && (s.mode === 'learn' || s.kind === 'town')) {
      const line = svgRef.current?.querySelector<SVGPathElement>(`.rv[data-rv="${river}"] .ln`);
      if (line) {
        mapView.frame(fitRiver(line.getBBox()));
        return;
      }
    }
    mapView.frame(fitDepartments(geometry.boxes, scopeCodes(ix, s), full));
  };

  /** Once the map is built: frame it, and start a round if the trainer opens in practice. */
  const started = useRef(false);
  const onBuilt = useEffectEvent(() => {
    if (started.current) return;
    started.current = true;
    zoomView();
    if (settings.mode === 'practice') practice.start();
  });
  useLayoutEffect(() => {
    if (geometry) onBuilt();
  }, [geometry]);

  // A new question: keep the prompt and the map in view on phones.
  useEffect(() => {
    if (round?.current) keepQuizInView();
  }, [round?.id, round?.seq]); // eslint-disable-line react-hooks/exhaustive-deps

  // On phones, feedback growing the prompt above the map never moves the map under the finger.
  useAnchoredMap(boxRef, [round?.feedback?.text], round?.id);

  /** Settings changed: clear the selection, re-frame if asked, restart practice or go back to learning. */
  const changed = (patch: Partial<Settings>, rezoom: boolean) => {
    const next = update(patch);
    setPicked(null);
    if (rezoom) zoomView(next);
    if (next.mode === 'practice') practice.start(undefined, next);
    else practice.clear();
  };

  const onFilter = (key: FilterKey, value: string) => {
    if (key === 'labels') update({ labels: value as Settings['labels'] });
    else changed({ [key]: value }, key === 'scope' || key === 'river');
  };

  /**
   * What the pointer is on: the item of the current set (the nearest visible dot within 22 px
   * for cities; otherwise the river or department under it, with bigger targets for tiny
   * departments on touch), or a zoom factor for a touch tap on a dense cluster of tiny ones.
   */
  const targetAt = (p: ScreenPoint): { unit: string | null; neutral?: boolean } | { zoom: number } => {
    const svg = svgRef.current;
    if (!svg || !geometry) return { unit: null };
    if (isLandSet(settings.set)) return landTarget(svg, geometry, p);
    if (settings.set === 'city') {
      const m = svg.getScreenCTM();
      if (!m) return { unit: null };
      const dots = ix.cities
        .filter((c) => cityStyle(mapState, c.id).dot)
        .map((c) => {
          const [x, y] = geometry.pos[c.id];
          const s = new DOMPoint(x, y).matrixTransform(m);
          return { item: c.id, x: s.x, y: s.y };
        });
      return { unit: nearestWithin(dots, { x: p.clientX, y: p.clientY }, 22) };
    }
    const el = document.elementFromPoint(p.clientX, p.clientY);
    const unitOf = (e: Element | null) => e?.closest<SVGElement>('.dep, .pin')?.dataset.code;
    let department = unitOf(el);
    const m = p.pointerType === 'touch' && settings.set !== 'riv' ? svg.getScreenCTM() : null;
    if (m) {
      const screenBoxes = Object.entries(geometry.boxes).map(([code, b]) => ({
        code,
        x: m.a * b.x + m.e,
        y: m.d * b.y + m.f,
        w: m.a * b.w,
        h: m.d * b.h,
      }));
      const point = { x: p.clientX, y: p.clientY };
      const near = unitsNear(point, (x, y) => unitOf(document.elementFromPoint(x, y)));
      const touch = resolveTouch(department, point, screenBoxes, near);
      if ('zoom' in touch) return touch;
      department = touch.unit;
    }
    return { unit: unitFromHit(ix, settings, { river: el?.closest<SVGGElement>('.rv')?.dataset.rv, department }) };
  };
  /**
   * A landscape zone: Learn → the zone under the pointer (inside the country); Practice `find`
   * → the zone, or a neutral tap near a border, outside the country or on no zone.
   */
  const landTarget = (svg: SVGSVGElement, g: Geometry, p: ScreenPoint) => {
    const m = svg.getScreenCTM();
    if (!m) return { unit: null };
    const inCountry = !!document.elementFromPoint(p.clientX, p.clientY)?.closest('.dep');
    const s = new DOMPoint(p.clientX, p.clientY).matrixTransform(m.inverse());
    if (settings.mode === 'learn') {
      if (!inCountry) return { unit: null };
      const [lat, lon] = g.projection.unproject(s.x, s.y);
      const id = zonesAt(ix.landZones, lat, lon)[0];
      return { unit: id ? zoneItem(id) : null };
    }
    if (settings.kind !== 'find') return { unit: null };
    const id = landTap({
      zones: ix.landZones,
      project: g.projection.project,
      unproject: g.projection.unproject,
      p: [s.x, s.y],
      z: mapView.z,
      inCountry,
    });
    return id ? { unit: zoneItem(id) } : { unit: null, neutral: true };
  };
  const unitAt = (p: ScreenPoint) => {
    const target = targetAt(p);
    return 'unit' in target ? target.unit : null;
  };

  const tipAt = (u: string, p: ScreenPoint, hideAfter?: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    const top = p.clientY - r.top;
    // Visual cues, pointing with a mouse: the province's cues with thumbnails (a finger would cover them).
    if (isCueSet(settings.set) && hideAfter === undefined && ix.departmentByCode[u]) {
      const all = cuesIn(ix, u).map(
        ({ cue, role }): TipCue => ({
          id: cue.id,
          name: cue.samples ? `${cue.name} · ${cue.samples[0].text}` : cue.name,
          typical: role === 'core',
          thumb: cue.photos[0] && photoUrl(cue.photos[0], 'thumb'),
          photo: cue.photos[0] && photoUrl(cue.photos[0], 'mid'),
          alt: cue.alt,
          selected: cue.id === selected,
        }),
      );
      // Country meta: the items of the current category first (the selected item's, or the Category filter's).
      const category = isMetaSet(settings.set)
        ? (ix.cueById[selected ?? '']?.category ?? (settings.cat === 'all' ? null : settings.cat))
        : null;
      const inCategory = (c: TipCue) => !category || ix.cueById[c.id]?.category === category;
      const cues = [
        ...all.filter((c) => c.selected),
        ...all.filter((c) => !c.selected && inCategory(c)),
        ...all.filter((c) => !c.selected && !inCategory(c)),
      ].slice(0, 3);
      // The first cue with a large photo, the rest as rows (sizes as in index.css, .tip.rich).
      const height = cues.length
        ? 40 + (cues[0].photo ? 196 : 0) + 40 + 52 * (cues.length - 1) + (all.length > 3 ? 22 : 0)
        : 60;
      const at = placeTip(p.clientX - r.left, top, { w: 300, h: height }, r.width, r.height);
      setTip({
        text: ix.departmentByCode[u].name,
        cues,
        more: all.length - cues.length,
        otherCategories: isMetaSet(settings.set) || undefined,
        placed: true,
        left: at.left,
        top: at.top,
        lang,
      });
      return;
    }
    setTip({
      text: tipText(ix, settings.set, u),
      left: Math.min(Math.max(p.clientX - r.left, 90), r.width - 90),
      top,
      lang,
      hideAfter,
    });
  };

  const toSvg = (p: ScreenPoint) => {
    const pt = new DOMPoint(p.clientX, p.clientY).matrixTransform(svgRef.current!.getScreenCTM()!.inverse());
    return { x: pt.x, y: pt.y };
  };

  const onHover = (p: ScreenPoint) => {
    if (!geometry) return;
    const u = unitAt(p);
    const { mode, kind, set } = settings;
    // No hover on "Old on new map" (kind `town` of `suc`): it would outline the old province.
    const can = mode === 'learn' || (kind === 'find' && set !== 'city') || (kind === 'town' && set === 'nom');
    setHovered(can && u && !ix.cityById[u] ? u : null);
    if (mode === 'learn' && u) tipAt(u, p);
    else setTip(null);
  };

  const onTap = (p: ScreenPoint) => {
    if (!geometry) return;
    const target = targetAt(p);
    if ('zoom' in target) {
      // A dense cluster of tiny units under a finger: zoom in, answer nothing.
      mapView.zoomAt(1 / target.zoom, toSvg(p));
      setTip(null);
      return;
    }
    const u = target.unit;
    if (settings.mode === 'learn') {
      setPicked(u && !ix.cityById[u] && settings.set === 'city' ? null : u || null);
      if (u) {
        tipAt(u, p, 2500);
        setRevealAsked((n) => n + 1);
      }
      return;
    }
    practice.click(u, toSvg(p), 'neutral' in target && target.neutral);
  };

  /** A pin activated with the keyboard (Country meta): as a tap on that country. */
  const onPick = (code: string) => {
    if (!geometry?.boxes[code]) return;
    if (settings.mode === 'learn') {
      setPicked(code);
      setRevealAsked((n) => n + 1);
      return;
    }
    const b = geometry.boxes[code];
    practice.click(code, { x: b.cx, y: b.cy });
  };

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'SELECT') return;
    // The guide and maps popup, its button and the photo dialogs keep their own keys.
    if (target.closest?.('dialog, #guide')) return;
    if (settings.mode === 'practice' && (e.key === 'Enter' || e.key === ' ') && target.closest?.('.seg,.choices,#prompt'))
      e.preventDefault();
    if (settings.mode !== 'practice' || !round || !round.current) return;
    if (e.key === 'Enter' && needsNextButton(settings, round)) {
      e.preventDefault();
      practice.next();
      return;
    }
    if (settings.kind === 'name' && /^[1-5]$/.test(e.key)) {
      const u = round.choices?.[Number(e.key) - 1];
      if (u) practice.choose(u);
    }
  });
  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKey(e);
    document.addEventListener('keydown', listener);
    return () => document.removeEventListener('keydown', listener);
  }, []);

  const redraw = useMemo(() => ({ settings, round, picked, ix, progress }), [settings, round, picked, ix, progress]);
  const placed = geometry?.placed ?? new Set<string>();
  const panel: PanelProps = {
    ix,
    settings,
    round,
    selected,
    placed,
    stats: (items) => stats(items.map((u) => progressKeyOf(ix, settings.set, u, signQuiz(ix, settings)))),
    redraw,
    touchOnly: touchOnly(),
    onSelect: (u) => {
      setPicked(u);
      if (settings.mode === 'learn') setRevealAsked((n) => n + 1);
      if (ix.departmentByCode[u] && settings.set === 'dep' && geometry)
        mapView.show(fitDepartments(geometry.boxes, [u], full));
      // A visual cue: frame where it is seen, so a local cue's ring is in view.
      const cue = ix.cueById[u];
      if (cue && geometry && !isMetaSet(settings.set)) mapView.show(fitDepartments(geometry.boxes, [...cue.core, ...cue.also], full));
    },
    onCategory: (c) => changed({ cat: c }, false),
    onPractise: () => changed({ mode: 'practice' }, false),
    onResetProgress: () => {
      const records = resetSet(settings.set);
      if (settings.mode === 'practice') practice.start(undefined, settings, records);
    },
    onChoose: practice.choose,
    onNext: practice.next,
    onRestart: () => round && practice.start(round.items),
    onPractiseMissed: (items) => practice.start(items),
    onNewRound: () => practice.start(),
  };
  const learn = settings.mode === 'learn';
  const below = !learn && !!geometry && !!round && tilesBelowMap({ ix, settings, round });
  const land = settings.set === 'land';
  const reliefButton = land
    ? { on: settings.landRelief, onToggle: () => update({ landRelief: !settings.landRelief }) }
    : { on: settings.relief, onToggle: () => update({ relief: !settings.relief }) };

  return (
    <>
      <Header country={base.country.id} prefs={prefs} ix={base} set={settings.set} onSet={(set) => changed({ set }, true)} />
      <ControlBar
        ix={base}
        settings={settings}
        onMode={(mode) => changed({ mode }, true)}
        onKind={(kind, exact) => changed({ kind, exact }, settings.set === 'riv')}
        onFilter={onFilter}
      />
      <div className={learn ? 'app learning' : below ? 'app tiled' : 'app'}>
        <MapView
          state={mapState}
          groups={groups}
          geometry={geometry}
          view={mapView.view}
          framed={mapView.framed}
          width={mapView.size.width}
          hovered={hovered}
          flash={practice.flash}
          tip={tip && tip.lang === lang ? tip : null}
          svgRef={svgRef}
          boxRef={boxRef}
          onMeasure={setBoxes}
          onResize={mapView.setSize}
          onHover={onHover}
          onLeave={() => {
            setTip(null);
            setHovered(null);
          }}
          onTap={onTap}
          onPick={onPick}
          onZoom={(factor, p) => mapView.zoomAt(factor, toSvg(p))}
          onPan={(dx, dy) => {
            mapView.pan(dx, dy);
            setTip(null);
          }}
          onReset={() => zoomView()}
          relief={country.relief && learn ? reliefButton : undefined}
        />
        <div id="prompt" className="card">
          {!geometry ? (
            <p className="k">{t('panel.loading')}</p>
          ) : learn ? (
            <LearnPrompt {...panel} />
          ) : round ? (
            <PracticePrompt {...panel} />
          ) : null}
        </div>
        {below && (
          <div id="choices">
            <TileChoices {...panel} />
          </div>
        )}
        {!learn && <div id="more">{geometry && round && <PracticeMore {...panel} />}</div>}
        {learn && <div id="detail">{geometry && <LearnDetail {...panel} />}</div>}
      </div>
      <p className="hint credits" id="credits" dangerouslySetInnerHTML={{ __html: ix.copy.credits }} />
      {country.relief && <p className="hint credits">{t('credits.relief')}</p>}
      {(country.sets.includes('vis') || country.sets.includes('land') || country.sets.includes('meta')) && <p className="hint credits">{t('credits.photos')}</p>}
    </>
  );
}
