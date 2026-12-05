import { useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ControlBar, type FilterKey } from '../components/ControlBar';
import { Header } from '../components/Header';
import { MapView, type ScreenPoint, type Tip } from '../components/map/MapView';
import { LearnMore, LearnPrompt } from '../components/panel/LearnPanel';
import { PracticeMore, PracticePrompt } from '../components/panel/PracticePanel';
import type { PanelProps } from '../components/panel/types';
import { t } from '../i18n';
import { successorView, type CountryIndex } from '../services/country/countryIndex';
import type { Settings } from '../services/practice/settings';
import type { TrainerStorage } from '../services/storage/trainerStorage';
import type { Point } from '../types/geo';
import { resolveRoadTap, type RoadTap } from '../services/roads/tap';
import { buildGeometry, landGroups, parseViewBox, type Box } from '../services/trainer/geometry';
import { resolveTouch } from '../services/trainer/hitArea';
import { progressKeyOf, scopeCodes, tipText, unitFromHit } from '../services/trainer/items';
import { cityStyle } from '../services/trainer/mapLabels';
import { learnSelection, type MapState } from '../services/trainer/mapState';
import { needsNextButton } from '../services/trainer/practice';
import { roadAnnouncement } from '../services/trainer/roadText';
import { drawnRoadLines, targetDrawn } from '../services/trainer/roadStyle';
import { ROAD_FRAME_KM, fullWidthKm, kmPerUnit, roadFrame, roadViewState, roadZoomCap, type Size } from '../services/trainer/roadView';
import { MAX_ZOOM, fitDepartments, fitRiver, fitRoad, nearestWithin } from '../services/trainer/view';
import { useLanguage } from '../state/LanguageContext';
import { useAnchoredMap } from '../state/useAnchoredMap';
import { useMapView } from '../state/useMapView';
import { usePractice } from '../state/usePractice';
import { useProgress } from '../state/useProgress';
import { useRoadShields } from '../state/useRoadShields';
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

/** Learn and practice for one country: the header's study sets, the control bar, the map and the panel. */
export function Trainer({ ix: base, storage, prefs }: Props) {
  const { lang } = useLanguage();
  const { country } = base;
  const valid = useMemo(
    () => ({
      regionKeys: (country.regions ?? []).map((r) => r.key),
      riverIds: country.rivers.rivers.map((r) => r.id),
      roadIds: country.roads?.roads.map((r) => r.id) ?? [],
      sets: country.sets,
      relief: !!country.relief,
    }),
    [country],
  );
  const { settings, update } = useSettings(storage, valid);
  // The successors set reuses the regions' code paths on a view of the index (docs/specs/successors.md);
  // the header and the control bar (Area filter) keep the real index.
  const successorSet = settings.set === 'suc';
  const ix = useMemo(() => (successorSet ? successorView(base) : base), [base, successorSet]);
  const { progress, record, retried, resetSet, stats } = useProgress(storage);

  const groups = useMemo(
    () => landGroups(country, successorSet ? country.successors : country.regions),
    [country, successorSet],
  );
  const [boxes, setBoxes] = useState<Record<string, Box> | null>(null);
  const geometry = useMemo(() => (boxes ? buildGeometry(ix, boxes) : null), [ix, boxes]);
  const full = useMemo(() => parseViewBox(country.outline.viewBox), [country]);
  // The Roads set zooms as deep as its deepest class needs (docs/specs/roads.md §2).
  const zoomCap = useMemo(
    () =>
      geometry && settings.set === 'road'
        ? roadZoomCap(fullWidthKm(geometry.projection, full), [...new Set(geometry.roads.map((r) => r.class))])
        : MAX_ZOOM,
    [geometry, settings.set, full],
  );
  const mapView = useMapView(full, zoomCap);
  const practice = usePractice({ ix, settings, geometry, progress, record, retried });
  const { round } = practice;

  const [picked, setPicked] = useState<string | null>(null);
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

  // The Roads set reads the view in km: which classes are drawn and wear shields follows from it.
  const roadView = useMemo(
    () =>
      geometry && settings.set === 'road'
        ? roadViewState(geometry.projection, mapView.view, full, mapView.size, zoomCap)
        : null,
    [geometry, settings.set, mapView.view, full, mapView.size, zoomCap],
  );
  const shields = useRoadShields({
    state: mapState,
    geometry,
    full,
    view: mapView.view,
    size: mapView.size,
    flash: practice.flash,
  });

  useEffect(() => {
    document.title = t('app.title', { country: ix.copy.countryName });
  }, [ix]);

  useEffect(() => {
    if (!tip?.hideAfter) return;
    const id = setTimeout(() => setTip(null), tip.hideAfter);
    return () => clearTimeout(id);
  }, [tip]);

  /** Shows the Area filter's region, or the chosen river, or the whole country. */
  const zoomView = (s: Settings = settings) => {
    if (!geometry) return;
    const { river } = s;
    const road = geometry.roadById[s.road];
    if (s.set === 'road' && s.mode === 'learn' && road) {
      mapView.show(fitRoad(road.bbox));
      return;
    }
    if (s.set === 'riv' && river !== 'all' && (s.mode === 'learn' || s.kind === 'town')) {
      const line = svgRef.current?.querySelector<SVGPathElement>(`.rv[data-rv="${river}"] .ln`);
      if (line) {
        mapView.show(fitRiver(line.getBBox()));
        return;
      }
    }
    mapView.show(fitDepartments(geometry.boxes, scopeCodes(ix, s), full));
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

  // Roads (docs/specs/roads.md §3): each question sets its own view. "Which road?" frames its road
  // with the neighbours around it; find starts at the whole map (or the Area) for the near step,
  // or asks the road at once when it is already drawn there; step 2 is framed on the near tap;
  // three misses frame the target.
  const frameRoad = useEffectEvent(() => {
    if (!geometry || settings.set !== 'road' || settings.mode !== 'practice' || !round?.current) return;
    const target = geometry.roadById[round.current];
    if (!target) return;
    const frame = (kind: keyof typeof ROAD_FRAME_KM, at: { x: number; y: number }) => {
      const size: Size = mapView.size.width > 0 ? mapView.size : { width: full.w, height: full.h };
      const widths = ROAD_FRAME_KM[kind];
      mapView.show(
        roadFrame({
          target: target.parts,
          at,
          widthKm: size.width <= 600 ? widths.phone : widths.desktop,
          kmPerUnit: kmPerUnit(geometry.projection, at),
          size,
        }),
      );
    };
    const centre = { x: target.bbox.x + target.bbox.w / 2, y: target.bbox.y + target.bbox.h / 2 };
    if (settings.kind === 'name') frame('name', centre);
    else if (round.locked) frame('find', centre);
    else if (round.findStep === 'road') {
      if (round.frameAt) frame('find', round.frameAt);
    } else {
      const start = fitDepartments(geometry.boxes, scopeCodes(ix, settings), full);
      mapView.show(start);
      const view = roadViewState(geometry.projection, start, full, mapView.size, zoomCap);
      if (view.visibility.drawn.includes(target.class)) practice.skipNear();
    }
  });
  useEffect(() => {
    frameRoad();
  }, [round?.id, round?.seq, round?.locked, round?.findStep]);

  // The "zoom in" nudge ends as soon as the target is on the map.
  const nudgeDone = !!(round?.nudge === 'zoom' && roadView && geometry && targetDrawn(mapState, roadView, geometry));
  useEffect(() => {
    if (nudgeDone) practice.clearNudge();
  }, [nudgeDone]); // eslint-disable-line react-hooks/exhaustive-deps

  // On phones, feedback growing the prompt above the map never moves the map under the finger.
  useAnchoredMap(boxRef, [round?.feedback?.text, round?.hint, round?.nudge, round?.findStep]);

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
    else changed({ [key]: value }, key === 'scope' || key === 'river' || key === 'road');
  };

  /**
   * What the pointer is on: the item of the current set (the nearest visible dot within 22 px
   * for cities; otherwise the river or department under it, with bigger targets for tiny
   * departments on touch), or a zoom factor for a touch tap on a dense cluster of tiny ones.
   */
  const targetAt = (p: ScreenPoint): { unit: string | null } | { zoom: number } => {
    const svg = svgRef.current;
    if (!svg || !geometry) return { unit: null };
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
    let department = el?.closest<SVGPathElement>('.dep')?.dataset.code;
    const m = p.pointerType === 'touch' && settings.set !== 'riv' ? svg.getScreenCTM() : null;
    if (m) {
      const screenBoxes = Object.entries(geometry.boxes).map(([code, b]) => ({
        code,
        x: m.a * b.x + m.e,
        y: m.d * b.y + m.f,
        w: m.a * b.w,
        h: m.d * b.h,
      }));
      const touch = resolveTouch(department, { x: p.clientX, y: p.clientY }, screenBoxes);
      if ('zoom' in touch) return touch;
      department = touch.unit;
    }
    return { unit: unitFromHit(ix, settings, { river: el?.closest<SVGGElement>('.rv')?.dataset.rv, department }) };
  };
  const unitAt = (p: ScreenPoint) => {
    const target = targetAt(p);
    return 'unit' in target ? target.unit : null;
  };

  const tipAt = (u: string, p: ScreenPoint, hideAfter?: number) => {
    const r = boxRef.current!.getBoundingClientRect();
    setTip({
      text: tipText(ix, settings.set, u),
      left: Math.min(Math.max(p.clientX - r.left, 90), r.width - 90),
      top: p.clientY - r.top,
      lang,
      hideAfter,
    });
  };

  const toSvg = (p: ScreenPoint) => {
    const pt = new DOMPoint(p.clientX, p.clientY).matrixTransform(svgRef.current!.getScreenCTM()!.inverse());
    return { x: pt.x, y: pt.y };
  };

  /** A point of the screen in map units; null before the map is laid out. */
  const svgPoint = (p: ScreenPoint): Point | null => {
    const m = svgRef.current?.getScreenCTM();
    if (!m) return null;
    const pt = new DOMPoint(p.clientX, p.clientY).matrixTransform(m.inverse());
    return [pt.x, pt.y];
  };

  /** What a tap (or Enter at the crosshair) at `point` means in the Roads set. */
  const roadTapAt = (point: Point, pointerType?: string): RoadTap | null => {
    if (!geometry || !roadView) return null;
    const find = settings.mode === 'practice' && settings.kind === 'find';
    const target = find && round?.current ? geometry.roadById[round.current] : undefined;
    return resolveRoadTap({
      point,
      z: mapView.z,
      lines: drawnRoadLines(mapState, roadView, geometry, practice.flash),
      pointerType,
      target: target?.id,
      targetDrawn: targetDrawn(mapState, roadView, geometry),
      blanks: shields.filter((m) => m.blank).map((m) => ({ id: m.id, at: m.at })),
      near:
        target && round?.findStep === 'near'
          ? { parts: target.parts, kmPerUnit: kmPerUnit(geometry.projection, { x: point[0], y: point[1] }) }
          : undefined,
    });
  };

  /** A tap or a key answer on the map of the Roads set: select a road in Learn, answer a find question in Practice. */
  const answerRoad = (point: Point, p?: ScreenPoint) => {
    const tap = roadTapAt(point, p?.pointerType ?? 'keyboard');
    if (!tap) return;
    if (settings.mode === 'learn') {
      setPicked(tap.kind === 'road' ? tap.id : null);
      if (tap.kind === 'road' && p) tipAt(tap.id, p, 2500);
    } else if (settings.kind === 'find') practice.tapRoad(tap);
  };

  /** The map has keyboard focus (Roads): arrows pan, + and − zoom, Enter answers at the crosshair. */
  const onMapKey = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (!roadView || e.ctrlKey || e.metaKey || e.altKey) return;
    const centre: Point = [roadView.visible.x + roadView.visible.w / 2, roadView.visible.y + roadView.visible.h / 2];
    const step = e.shiftKey ? 240 : 80;
    const pan: Record<string, [number, number]> = {
      ArrowLeft: [step, 0],
      ArrowRight: [-step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    };
    if (pan[e.key]) mapView.pan(...pan[e.key]);
    else if (e.key === '+' || e.key === '=') mapView.zoomAt(0.66, { x: centre[0], y: centre[1] });
    else if (e.key === '-' || e.key === '_') mapView.zoomAt(1.5, { x: centre[0], y: centre[1] });
    else if (e.key === 'Enter') {
      // A revealed road is continued with Enter, which the page handles; otherwise Enter answers.
      if (settings.mode === 'practice' && (settings.kind !== 'find' || !round?.current || needsNextButton(settings, round)))
        return;
      answerRoad(centre);
    } else return;
    e.preventDefault();
    setTip(null);
  };

  const onHover = (p: ScreenPoint) => {
    if (!geometry) return;
    if (settings.set === 'road') {
      // Learn names the road under the mouse; Practice gives nothing away.
      const point = settings.mode === 'learn' ? svgPoint(p) : null;
      const tap = point && roadTapAt(point, 'mouse');
      setHovered(tap && tap.kind === 'road' ? tap.id : null);
      if (tap && tap.kind === 'road') tipAt(tap.id, p);
      else setTip(null);
      return;
    }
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
    if (settings.set === 'road') {
      const point = svgPoint(p);
      if (point) answerRoad(point, p);
      return;
    }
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
      if (u) tipAt(u, p, 2500);
      return;
    }
    practice.click(u, toSvg(p));
  };

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'SELECT') return;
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
    stats: (items) => stats(items.map((u) => progressKeyOf(ix, settings.set, u))),
    redraw,
    touchOnly: touchOnly(),
    onSelect: (u) => {
      setPicked(u);
      if (ix.departmentByCode[u] && settings.set === 'dep' && geometry)
        mapView.show(fitDepartments(geometry.boxes, [u], full));
      if (settings.set === 'road' && geometry?.roadById[u]) mapView.show(fitRoad(geometry.roadById[u].bbox));
    },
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

  return (
    <>
      <Header prefs={prefs} ix={base} set={settings.set} onSet={(set) => changed({ set }, true)} />
      <ControlBar
        ix={base}
        settings={settings}
        onMode={(mode) => changed({ mode }, true)}
        onKind={(kind) => changed({ kind }, settings.set === 'riv')}
        onFilter={onFilter}
      />
      <div className={learn ? 'app learning' : 'app'}>
        <MapView
          state={mapState}
          groups={groups}
          geometry={geometry}
          view={mapView.view}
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
          onZoom={(factor, p) => mapView.zoomAt(factor, toSvg(p))}
          onPan={(dx, dy) => {
            mapView.pan(dx, dy);
            setTip(null);
          }}
          onReset={() => zoomView()}
          relief={country.relief && learn ? { on: settings.relief, onToggle: () => update({ relief: !settings.relief }) } : undefined}
          road={roadView ? { view: roadView, shields } : undefined}
          onKeyDown={onMapKey}
        />
        <div className="sr" id="live" role="status" aria-live="polite">
          {roadAnnouncement(ix, settings, round)}
        </div>
        <div id="prompt" className="card">
          {!geometry ? (
            <p className="k">{t('panel.loading')}</p>
          ) : learn ? (
            <LearnPrompt {...panel} />
          ) : round ? (
            <PracticePrompt {...panel} />
          ) : null}
        </div>
        <div id="more">{geometry && (learn ? <LearnMore {...panel} /> : round && <PracticeMore {...panel} />)}</div>
      </div>
      <p className="hint credits" id="credits" dangerouslySetInnerHTML={{ __html: ix.copy.credits }} />
      {country.relief && <p className="hint credits">{t('credits.relief')}</p>}
    </>
  );
}
