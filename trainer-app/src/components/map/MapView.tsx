import { memo, useEffect, useEffectEvent, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { isWorld } from '../../data/countries';
import { t } from '../../i18n';
import { reliefMatrix } from '../../services/geo/relief';
import type { Box, Geometry, LandGroup, ViewBox } from '../../services/trainer/geometry';
import { toBox } from '../../services/trainer/geometry';
import { isDoubleTap, type TapMark } from '../../services/trainer/doubleTap';
import { codesOnly, groupAnswers, isCueSet, isGroupSet, scopeCodes } from '../../services/trainer/items';
import { dotNamesOnLeft, estimateLabelSize, estimateLinesSize, fitCodeLines, fitDotNames, LABEL_LINE_EM, nudges, placeLabels, sideEdges } from '../../services/trainer/labelCollision';
import { zonePath } from '../../services/trainer/landscape';
import { cityStyle, departmentLabel, departmentLabelMode, nameTownShown, regionLabelShown, riverLabelShown, riverTownStyle } from '../../services/trainer/mapLabels';
import type { MapState } from '../../services/trainer/mapState';
import {
  OUTCOME_COLORS,
  anchorShown,
  departmentStyle,
  landExampleShown,
  landZoneStyle,
  layersShown,
  riverStyle,
} from '../../services/trainer/mapStyle';
import { useLanguage } from '../../state/LanguageContext';
import type { LandZone, Relief } from '../../types/geo';

/** A visual cue in the rich tooltip (mouse only, visual cues set). */
export interface TipCue {
  id: string;
  name: string;
  /** Typical here, or seen here too. */
  typical: boolean;
  /** Thumbnail URL; absent when the cue has no photo. */
  thumb?: string;
  /** Larger photo URL, shown for the first cue. */
  photo?: string;
  alt: string;
  /** The cue selected in the panel, listed first. */
  selected: boolean;
}

/** The tooltip: text and position inside the map box; with `cues`, a rich tip under a title. */
export interface Tip {
  text: string;
  left: number;
  top: number;
  cues?: TipCue[];
  /** Cues not listed in a rich tip. */
  more?: number;
  /** `more` counts items in other categories (Country meta). */
  otherCategories?: boolean;
  /** `left`/`top` are the tip's top-left corner (`placeTip`), not the pointer. */
  placed?: boolean;
}

/** Where the pointer is, in screen pixels. */
export interface ScreenPoint {
  clientX: number;
  clientY: number;
  /** 'mouse', 'touch' or 'pen' for pointer events. */
  pointerType?: string;
}

interface Props {
  state: MapState;
  groups: LandGroup[];
  geometry: Geometry | null;
  view: ViewBox;
  /** The view the filters set: its proportions size the box on phones. */
  framed: ViewBox;
  /** The map's width on screen, px. */
  width: number;
  hovered: string | null;
  flash: string | null;
  tip: Tip | null;
  /** Shown instead of "Loading the map…" when the country failed to load. */
  failed?: boolean;
  svgRef: RefObject<SVGSVGElement | null>;
  boxRef: RefObject<HTMLDivElement | null>;
  onMeasure: (boxes: Record<string, Box>) => void;
  onResize: (size: { width: number; height: number }) => void;
  onHover: (p: ScreenPoint) => void;
  onLeave: () => void;
  onTap: (p: ScreenPoint) => void;
  onZoom: (factor: number, p: ScreenPoint) => void;
  onPan: (dx: number, dy: number) => void;
  /** Country meta: a pin was activated with the keyboard. */
  onPick?: (code: string) => void;
  onReset: () => void;
  /** The relief layer and its button; absent when the country has none or outside Learn. */
  relief?: { on: boolean; onToggle: () => void };
}

const hidden = (show: boolean) => (show ? undefined : { display: 'none' });

/** A name in the dot-name layer: shown or not, and whether its dot is drawn. */
interface DotNameEntry {
  id: string;
  name: string;
  show: boolean;
  dot: boolean;
  className?: string;
}
const RED = 'var(--red)';

/**
 * The map: department outlines grouped by region, rivers, labels and dots in fixed layers,
 * pan (drag), zoom (wheel, pinch, buttons) and taps. Labels, dots and strokes are sized by
 * the zoom so they keep their on-screen size.
 */
export function MapView(props: Props) {
  const { state, groups, geometry, view, framed, hovered, flash, tip, svgRef, boxRef } = props;
  const { ix, settings, round, z } = state;
  const { set } = settings;
  /** Answers and hover are whole groups (regions, or successors except "Old on new map"). */
  const wholeGroups = groupAnswers(settings);
  const { lang } = useLanguage();
  const landRef = useRef<SVGGElement>(null);
  const [dragging, setDragging] = useState(false);

  // Measure the departments once they are drawn: everything else is placed from their boxes.
  const onMeasure = useEffectEvent(props.onMeasure);
  useLayoutEffect(() => {
    const boxes: Record<string, Box> = {};
    landRef.current?.querySelectorAll<SVGPathElement>('.dep').forEach((p) => {
      boxes[p.dataset.code!] = toBox(p.getBBox());
    });
    onMeasure(boxes);
  }, [groups]);

  const onResize = useEffectEvent(props.onResize);
  useEffect(() => {
    const svg = svgRef.current!;
    const measure = () => {
      const r = svg.getBoundingClientRect();
      onResize({ width: r.width, height: r.height });
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(svg);
    return () => observer.disconnect();
  }, [svgRef]);

  // Pan, pinch and tap (a press without movement).
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ drag: { x: number; y: number } | null; moved: boolean; pinch: { d: number } | null }>({
    drag: null,
    moved: false,
    pinch: null,
  });

  const onWheel = useEffectEvent((e: WheelEvent) => {
    e.preventDefault();
    props.onZoom(Math.exp(e.deltaY * 0.0018), e);
  });
  useEffect(() => {
    const svg = svgRef.current!;
    const listener = (e: WheelEvent) => onWheel(e);
    svg.addEventListener('wheel', listener, { passive: false });
    return () => svg.removeEventListener('wheel', listener);
  }, [svgRef]);

  /** The last tap that answered, to tell a double tap from two taps. */
  const lastTap = useRef<TapMark | null>(null);
  const up = (e: React.PointerEvent) => {
    const g = gesture.current;
    const was = pointers.current.has(e.pointerId);
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) g.pinch = null;
    setDragging(false);
    if (was && !g.moved && e.type === 'pointerup' && pointers.current.size === 0) {
      // The second tap of a double tap zooms in and never answers; the first acted at once.
      const mark = { t: e.timeStamp, x: e.clientX, y: e.clientY };
      if (isDoubleTap(lastTap.current, mark)) {
        lastTap.current = null;
        props.onZoom(0.5, e);
      } else {
        lastTap.current = mark;
        props.onTap(e);
      }
    }
    if (pointers.current.size === 0) g.drag = null;
  };

  const zoomCentre = (factor: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    props.onZoom(factor, { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 });
  };

  const layers = layersShown(state);
  // Country meta: a focusable pin per country, in name order, lit when the country is filled.
  const pinCoords = ix.country.outline.pins;
  const pins = useMemo(() => {
    if (!pinCoords || !geometry) return [];
    const collator = new Intl.Collator(lang);
    return Object.keys(pinCoords)
      .filter((code) => geometry.placed.has(code) && ix.departmentByCode[code])
      .map((code) => {
        const s = departmentStyle(state, code);
        return {
          code,
          name: ix.departmentByCode[code].name,
          x: pinCoords[code][0],
          y: pinCoords[code][1],
          on: !s.out && s.fill !== 'var(--land)',
        };
      })
      .sort((a, b) => collator.compare(a.name, b.name));
  }, [pinCoords, geometry, ix, state, lang]);
  /** The anchor of the cue shown: in Learn the selected cue, in Practice the answered one. */
  const anchor = anchorShown(state);
  const flashPaths = useMemo(() => {
    if (!flash || flash.startsWith('g:') || ix.cityById[flash] || ix.riverById[flash]) return new Set<string>();
    return new Set(wholeGroups && ix.regionByKey[flash] ? ix.regionByKey[flash].codes : [flash]);
  }, [flash, ix, wholeGroups]);

  // Region labels that would overlap at this zoom: the bigger region (on screen) keeps its
  // spot; the other moves within its own region if it can, else fades out until zooming in
  // separates them (it stays in the DOM for screen readers and in the info card).
  // Widths are measured once drawn (their font scales with the zoom, so the on-screen width
  // stays the same) and again when the web font has loaded.
  const regionLabelRef = useRef<SVGGElement>(null);
  const [labelWidths, setLabelWidths] = useState<Record<string, number>>({});
  const measureLabels = useEffectEvent(() => {
    const widths: Record<string, number> = {};
    regionLabelRef.current?.querySelectorAll<SVGTextElement>('text').forEach((el) => {
      const w = el.getComputedTextLength?.() ?? 0;
      if (w > 0) widths[el.dataset.r!] = w * z;
    });
    const changed = Object.keys(widths).some((k) => Math.abs((labelWidths[k] ?? 0) - widths[k]) > 0.5);
    if (changed) setLabelWidths(widths);
  });
  useLayoutEffect(() => {
    // Measuring the drawn labels needs layout; the re-render happens before paint.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (geometry && isGroupSet(set)) measureLabels();
  }, [geometry, set]);
  useEffect(() => {
    document.fonts?.ready.then(() => measureLabels());
  }, []);
  const regionLabelPlacement = useMemo(() => {
    if (!geometry || !isGroupSet(set)) return { hidden: new Set<string>(), moved: {} };
    const fontSize = 13.5;
    return placeLabels(
      ix.regions.map((r) => {
        const boxes = r.codes.map((c) => geometry.boxes[c]).filter(Boolean);
        const x = geometry.regionCentres[r.key].x * z;
        const y = geometry.regionCentres[r.key].y * z;
        const size = { width: labelWidths[r.key] ?? estimateLabelSize(r.name, fontSize).width, height: fontSize * 1.15 };
        // A moved anchor must stay on one of the region's departments (by their boxes).
        const inside = (px: number, py: number) =>
          boxes.some((b) => px >= b.x * z && px <= (b.x + b.w) * z && py >= b.y * z && py <= (b.y + b.h) * z);
        return {
          key: r.key,
          x,
          y,
          ...size,
          // The bigger region on screen keeps its spot.
          priority: boxes.reduce((a, b) => a + b.w * b.h, 0) * z * z,
          alternatives: nudges({ x, y, ...size }, inside),
        };
      }),
    );
  }, [geometry, set, ix, z, labelWidths]);

  // Department labels go through the same pass: the unit with the bigger box on screen keeps
  // its spot, the others move inside their own box or fade out until zooming in separates them.
  const signLabels = settings.mode === 'learn' && departmentLabelMode(state) === 'sign';
  const departmentLabelPlacement = useMemo(() => {
    if (!geometry || set !== 'dep') return { hidden: new Set<string>(), moved: {} };
    const fontSize = 10.5;
    return placeLabels(
      geometry.departmentLabels.flatMap((l) => {
        const text = departmentLabel(state, l.code);
        const b = geometry.boxes[l.code];
        if (text === null || !b) return [];
        const x = l.x * z;
        const y = l.y * z;
        const size = estimateLabelSize(text, fontSize);
        const inside = (px: number, py: number) =>
          px >= b.x * z && px <= (b.x + b.w) * z && py >= b.y * z && py <= (b.y + b.h) * z;
        return [{ key: l.code, x, y, ...size, priority: b.w * b.h * z * z, alternatives: nudges({ x, y, ...size }, inside) }];
      }),
    );
  }, [geometry, set, state, z]);

  // Phone-zone labels and local-prefix labels share one pass (zones first): the bigger unit on
  // screen keeps its spot, the others move inside their own area or fade out until zoomed in.
  const telLabelPlacement = useMemo(() => {
    if (!geometry || set !== 'tel') return { hidden: new Set<string>(), moved: {}, linesOf: {} as Record<string, string[]> };
    const zoneFont = ix.phoneZones.length <= 8 ? 30 : 15;
    const prefixFont = codesOnly(ix) ? 10.5 : 8;
    const inBox = (b: { x: number; y: number; w: number; h: number }, px: number, py: number) =>
      px >= b.x * z && px <= (b.x + b.w) * z && py >= b.y * z && py <= (b.y + b.h) * z;
    const zones = geometry.zoneLabels.map((l) => {
      const boxes = (ix.departmentsInZone[l.zone] ?? []).map((c) => geometry.boxes[c]).filter(Boolean);
      const x = l.x * z;
      const y = l.y * z;
      const size = estimateLabelSize(l.zone, zoneFont);
      return {
        key: `z:${l.zone}`,
        x,
        y,
        ...size,
        priority: 1e9 + boxes.reduce((a, b) => a + b.w * b.h, 0) * z * z,
        alternatives: nudges({ x, y, ...size }, (px, py) => boxes.some((b) => inBox(b, px, py))),
      };
    });
    const off = new Set<string>();
    const linesOf: Record<string, string[]> = {};
    const codes = scopeCodes(ix, state.settings);
    const scope = codes && new Set(codes);
    const prefixes = geometry.prefixLabels.flatMap((l) => {
      const b = geometry.boxes[l.code];
      if (!b) return [];
      if (scope && !scope.has(l.code)) {
        off.add(`p:${l.code}`);
        return [];
      }
      const x = l.x * z;
      const y = l.y * z;
      // Codes lying over a neighbour would name them there: fit them into the unit, or wait for the zoom.
      const lines = codesOnly(ix) ? fitCodeLines(l.codes, { width: b.w * z, height: b.h * z }, prefixFont) : [l.codes.join(' ')];
      if (!lines) {
        off.add(`p:${l.code}`);
        return [];
      }
      linesOf[l.code] = lines;
      const size = estimateLinesSize(lines, prefixFont);
      return [
        {
          key: `p:${l.code}`,
          x,
          y,
          ...size,
          priority: b.w * b.h * z * z,
          alternatives: nudges({ x, y, ...size }, (px, py) => inBox(b, px, py)),
        },
      ];
    });
    const placement = placeLabels([...zones, ...prefixes]);
    return { ...placement, hidden: new Set([...placement.hidden, ...off]), linesOf };
  }, [geometry, set, ix, z, state.settings]);

  const rivers = useMemo(() => {
    if (!geometry) return [];
    const styled = geometry.rivers.map((r) => ({ ...r, style: riverStyle(state, r.id) }));
    // Highlighted rivers go on top.
    return [...styled.filter((r) => !r.style.highlighted), ...styled.filter((r) => r.style.highlighted)];
  }, [geometry, state]);

  // River names: a longer river keeps its middle, another moves along its course or waits for the zoom.
  const riverNames = useMemo(
    () =>
      placeLabels(
        (geometry?.rivers ?? [])
          .filter((r) => riverLabelShown(state, r.id))
          .map((r) => ({
            key: r.id,
            x: r.labelAt[0] * z,
            y: r.labelAt[1] * z,
            ...estimateLabelSize(ix.riverById[r.id].name, 12.5),
            priority: ix.riverById[r.id].lengthKm + (state.selected === r.id ? 1e6 : 0),
            alternatives: r.labelSpots.map(([x, y]) => ({ dx: (x - r.labelAt[0]) * z, dy: (y - r.labelAt[1]) * z })),
          })),
      ),
    [geometry, state, ix, z],
  );

  const dot = (id: string, fill: string, big = false) => {
    const [x, y] = geometry!.pos[id];
    return <circle cx={x} cy={y} r={(big ? 7 : 3.6) / z} strokeWidth={1.5 / z} style={fill ? { fill } : undefined} />;
  };
  // Dot names, and which of them go left of their dot: a name whose right side would cover
  // another shown dot (Bengaluru over Chennai at India's full view) or be cut at the map's edge moves left if that is clear.
  const dotNames: DotNameEntry[] = geometry
    ? [
        ...ix.riverTowns.map((t) => {
          const show = layers.rivers && riverTownStyle(state, t.id).show;
          return { id: t.id, name: t.name, show, dot: show };
        }),
        ...ix.nameTowns.map((t) => {
          const show = layers.nameTowns && nameTownShown(state, t.id);
          return { id: t.id, name: t.name, show, dot: show };
        }),
        ...ix.landExamples.map((e) => {
          const s = landExampleShown(state, e.id);
          return { id: 'x:' + e.id, name: e.name, show: s.text, dot: s.dot };
        }),
        ...ix.cities.map((c) => {
          const s = cityStyle(state, c.id);
          return { id: c.id, name: c.name, show: s.dot && s.text, dot: s.dot, className: s.pulse ? 'pulse' : undefined };
        }),
      ]
    : [];
  const dotNameSides = geometry
    ? dotNamesOnLeft(
        dotNames.filter((n) => n.show).map((n) => ({ key: n.id, x: geometry.pos[n.id][0] * z, y: geometry.pos[n.id][1] * z, text: n.name })),
        dotNames.filter((n) => n.dot).map((n) => ({ x: geometry.pos[n.id][0] * z, y: geometry.pos[n.id][1] * z })),
        12,
        7,
        4,
        sideEdges(framed, z, props.width),
      )
    : new Set<string>();
  // A name pattern's examples crowd its area: those that still overlap wait for a zoom.
  const exampleNames = geometry
    ? fitDotNames(
        dotNames
          .filter((n) => n.show && ix.nameTownById[n.id])
          .map((n) => ({ key: n.id, x: geometry.pos[n.id][0] * z, y: geometry.pos[n.id][1] * z, text: n.name })),
        dotNameSides,
        12,
        7,
        0,
      )
    : null;
  /** A dot's name, drawn in the label layer above every dot: right of it, or left of it (`left`). */
  const dotLabel = (n: DotNameEntry) => {
    const [x, y] = geometry!.pos[n.id];
    const left = ix.nameTownById[n.id] ? exampleNames!.left.has(n.id) : dotNameSides.has(n.id);
    const className = [n.className, left && 'left', exampleNames!.hidden.has(n.id) && 'collide'].filter(Boolean).join(' ') || undefined;
    return (
      <text key={n.id} data-l={n.id} x={x} y={y} dx={(left ? -7 : 7) / z} className={className} style={hidden(n.show)}>
        {n.name}
      </text>
    );
  };

  return (
    <div className="mapbox" id="box" ref={boxRef} style={{ '--frame': framed.w / framed.h } as CSSProperties}>
      <svg
        id="map"
        ref={svgRef}
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        preserveAspectRatio="xMidYMid meet"
        aria-label={isWorld(ix.country.id) ? t('map.worldLabel') : t('map.label', { country: ix.copy.countryName })}
        className={dragging ? 'drag' : undefined}
        data-relief={props.relief?.on ? '' : undefined}
        data-set={set}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId);
          const g = gesture.current;
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          g.moved = false;
          if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            g.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) };
            g.drag = null;
          } else g.drag = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          const g = gesture.current;
          if (!pointers.current.has(e.pointerId)) {
            props.onHover(e);
            return;
          }
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (g.pinch && pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            props.onZoom(g.pinch.d / d, { clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
            g.pinch.d = d;
            g.moved = true;
            return;
          }
          if (g.drag) {
            const dx = e.clientX - g.drag.x;
            const dy = e.clientY - g.drag.y;
            if (!g.moved && Math.hypot(dx, dy) < 6) return;
            g.moved = true;
            setDragging(true);
            props.onPan(dx, dy);
            g.drag = { x: e.clientX, y: e.clientY };
          }
        }}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={props.onLeave}
      >
        <defs>
          {/* Departments where a visual cue is seen "too" (mapStyle ALSO_HATCH); sized to the zoom. */}
          {(['alsoHatch', 'alsoHatchMuted'] as const).map((id) => (
            <pattern key={id} id={id} patternUnits="userSpaceOnUse" width={6 / z} height={6 / z} patternTransform="rotate(45)">
              <rect width={6 / z} height={6 / z} style={{ fill: 'var(--land)' }} />
              <rect width={2.2 / z} height={6 / z} style={{ fill: id === 'alsoHatch' ? 'var(--hl)' : 'var(--mute)' }} />
            </pattern>
          ))}
        </defs>
        {ix.country.outline.background && <path id="bg" className="bg-land" d={ix.country.outline.background} />}
        <g id="land" ref={landRef}>
          {groups.map((g, i) => (
            <g
              key={g.region ?? i}
              className={wholeGroups && hovered === g.region ? 'reg hov' : 'reg'}
              data-r={g.region}
            >
              {g.departments.map((d) => (
                <path key={'h' + d.code} className="halo" d={d.path} />
              ))}
              {g.departments.map((d) => {
                const s = geometry ? departmentStyle(state, d.code) : null;
                const red = flashPaths.has(d.code);
                const cls = ['dep', s?.out && 'out', s?.pulse && 'pulse', !wholeGroups && hovered === d.code && 'hov'];
                return (
                  <path
                    key={d.code}
                    className={cls.filter(Boolean).join(' ')}
                    data-code={d.code}
                    d={d.path}
                    style={
                      s
                        ? { fill: red ? RED : s.fill, stroke: red ? (wholeGroups ? RED : 'var(--dline)') : s.stroke }
                        : undefined
                    }
                  />
                );
              })}
            </g>
          ))}
        </g>
        {props.relief?.on && geometry && ix.country.relief && (
          <ReliefLayer relief={ix.country.relief} affine={geometry.projection.affine} outline={ix.country.outline.locations} />
        )}
        {ix.landZones.length > 0 && (
          <LandLayer
            state={state}
            geometry={geometry}
            flash={flash}
            outline={ix.country.outline.locations}
            show={set === 'land'}
          />
        )}
        <g id="riv" style={hidden(layers.rivers)}>
          {rivers.map((r) => {
            const color = flash === r.id ? RED : r.style.color;
            return (
              <g
                key={r.id}
                className={['rv', r.style.pulse && 'pulse', hovered === r.id && 'hov'].filter(Boolean).join(' ')}
                data-rv={r.id}
              >
                <path
                  className="ln"
                  d={r.d}
                  data-w={r.width}
                  style={{
                    strokeWidth: r.width * (r.style.highlighted ? 1.7 : 1) + 'px',
                    ...(color ? { stroke: color } : {}),
                  }}
                />
                <path className="hit" d={r.d} />
              </g>
            );
          })}
        </g>
        <g id="rvl" className="lab" fontSize={12.5 / z} strokeWidth={3 / z} style={hidden(layers.rivers)}>
          {geometry?.rivers.map((r) => (
            <text
              key={r.id}
              data-rv={r.id}
              className={riverNames.hidden.has(r.id) ? 'collide' : undefined}
              x={r.labelAt[0] + (riverNames.moved[r.id]?.dx ?? 0) / z}
              y={r.labelAt[1] + (riverNames.moved[r.id]?.dy ?? 0) / z}
              dy={-9 / z}
              style={hidden(riverLabelShown(state, r.id))}
            >
              {ix.riverById[r.id].name}
            </text>
          ))}
        </g>
        <g id="tw" className="lab cty" fontSize={12 / z} strokeWidth={3 / z} style={hidden(layers.rivers)}>
          {geometry &&
            ix.riverTowns.map((town) => {
              const s = riverTownStyle(state, town.id);
              return (
                <g key={town.id} data-t={town.id} style={hidden(s.show)}>
                  {dot(town.id, s.fill)}
                </g>
              );
            })}
        </g>
        <g
          id="zl"
          className="lab"
          fontSize={(ix.phoneZones.length <= 8 ? 30 : 15) / z}
          strokeWidth={4 / z}
          style={hidden(layers.zones)}
        >
          {geometry?.zoneLabels.map((l) => (
            <text
              key={l.zone}
              className={telLabelPlacement.hidden.has(`z:${l.zone}`) ? 'collide' : undefined}
              x={l.x + (telLabelPlacement.moved[`z:${l.zone}`]?.dx ?? 0) / z}
              y={l.y + (telLabelPlacement.moved[`z:${l.zone}`]?.dy ?? 0) / z}
            >
              {l.zone}
            </text>
          ))}
        </g>
        <g
          id="lp"
          className={codesOnly(ix) ? 'lab codes' : 'lab'}
          fontSize={(codesOnly(ix) ? 10.5 : 8) / z}
          strokeWidth={2.5 / z}
          style={hidden(layers.prefixes)}
        >
          {geometry?.prefixLabels.map((l) => {
            const lines = telLabelPlacement.linesOf[l.code] ?? [l.codes.join(' ')];
            const x = l.x + (telLabelPlacement.moved[`p:${l.code}`]?.dx ?? 0) / z;
            return (
              <text
                key={l.code}
                className={telLabelPlacement.hidden.has(`p:${l.code}`) ? 'collide' : undefined}
                x={x}
                y={l.y + (telLabelPlacement.moved[`p:${l.code}`]?.dy ?? 0) / z}
              >
                {lines.length === 1
                  ? lines[0]
                  : lines.map((line, i) => (
                      <tspan key={line} x={x} dy={`${i ? LABEL_LINE_EM : (-(lines.length - 1) / 2) * LABEL_LINE_EM}em`}>
                        {line}
                      </tspan>
                    ))}
              </text>
            );
          })}
        </g>
        <g id="nx" className="lab cty" fontSize={12 / z} strokeWidth={3 / z} style={hidden(layers.nameTowns)}>
          {geometry &&
            ix.nameTowns.map((town) => {
              const show = nameTownShown(state, town.id);
              return (
                <g key={town.id} data-n={town.id} style={hidden(show)}>
                  {dot(town.id, '')}
                </g>
              );
            })}
        </g>
        <g id="lx" className="lab cty" fontSize={12 / z} strokeWidth={3 / z} style={hidden(set === 'land')}>
          {geometry &&
            ix.landExamples.map((e) => (
              <g key={e.id} data-x={e.id} className="big" style={hidden(landExampleShown(state, e.id).dot)}>
                {dot('x:' + e.id, 'var(--blue)', true)}
              </g>
            ))}
        </g>
        <g id="labD" className="lab" fontSize={10.5 / z} strokeWidth={3 / z}>
          {geometry?.departmentLabels.map((l) => {
            const text = departmentLabel(state, l.code);
            return (
              <text
                key={l.code}
                className={departmentLabelPlacement.hidden.has(l.code) ? 'collide' : undefined}
                data-code={l.code}
                lang={signLabels ? ix.country.signLang : undefined}
                x={l.x + (departmentLabelPlacement.moved[l.code]?.dx ?? 0) / z}
                y={l.y + (departmentLabelPlacement.moved[l.code]?.dy ?? 0) / z}
                style={hidden(text !== null)}
              >
                {text}
              </text>
            );
          })}
        </g>
        <g id="labR" ref={regionLabelRef} className="lab" fontSize={13.5 / z} strokeWidth={3.5 / z}>
          {geometry &&
            ix.regions.map((r) => (
              <text
                key={r.key}
                className={regionLabelPlacement.hidden.has(r.key) ? 'rn collide' : 'rn'}
                data-r={r.key}
                x={geometry.regionCentres[r.key].x + (regionLabelPlacement.moved[r.key]?.dx ?? 0) / z}
                y={geometry.regionCentres[r.key].y + (regionLabelPlacement.moved[r.key]?.dy ?? 0) / z}
                style={hidden(regionLabelShown(state, r.key))}
              >
                {r.name}
              </text>
            ))}
        </g>
        <g id="cty" className="lab cty" fontSize={12 / z} strokeWidth={3 / z}>
          {geometry &&
            ix.cities.map((c) => {
              const s = cityStyle(state, c.id);
              const cls = [s.big && 'big', s.pulse && 'pulse'].filter(Boolean).join(' ') || undefined;
              return (
                <g key={c.id} data-c={c.id} data-t={c.tier} className={cls} style={hidden(s.dot)}>
                  {dot(c.id, flash === c.id ? RED : s.fill, s.big)}
                </g>
              );
            })}
        </g>
        {/* Names of river towns, place-name towns and cities, above all dots so no dot covers a name. */}
        <g id="dotL" className="lab cty" fontSize={12 / z} strokeWidth={3 / z}>
          {geometry && (
            <>
              {dotNames.map(dotLabel)}
            </>
          )}
        </g>
        {/* Visual cues: the place a very local cue is around, as a ring with its name. */}
        <g id="anc" className="lab cty" fontSize={12 / z} strokeWidth={3 / z} style={hidden(layers.anchors)}>
          {geometry && anchor && (
            <AnchorMark at={geometry.projection.project(anchor.lat, anchor.lon)} name={anchor.name} z={z} />
          )}
          {/* "Map → photo": a ring around the asked province, which may be a few pixels wide. */}
          {geometry && isCueSet(set) && settings.kind === 'name' && round?.focus && geometry.boxes[round.focus] && (
            <circle
              className="ring focus"
              cx={geometry.boxes[round.focus].cx}
              cy={geometry.boxes[round.focus].cy}
              r={Math.max(14 / z, Math.hypot(geometry.boxes[round.focus].w, geometry.boxes[round.focus].h) / 2 + 6 / z)}
              strokeWidth={2.5 / z}
            />
          )}
        </g>
        {pins.length > 0 && (
          <g id="pins">
            {pins.map((p) => (
              <g
                key={p.code}
                className={p.on ? 'pin on' : 'pin'}
                data-code={p.code}
                transform={`translate(${p.x} ${p.y})`}
                tabIndex={0}
                role="button"
                aria-label={p.name}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter' && e.key !== ' ') return;
                  e.preventDefault();
                  props.onPick?.(p.code);
                }}
              >
                <circle className="pin-hit" r={11 / z} />
                <circle className="pin-dot" r={3.6 / z} />
              </g>
            ))}
          </g>
        )}
        <g id="fx">
          {geometry && round?.guess && round.current && <DistanceMark state={state} geometry={geometry} />}
        </g>
      </svg>
      <div className="msg" id="msg" style={hidden(!geometry)}>
        {props.failed ? t('app.startFailed') : t('app.loadingMap')}
      </div>
      <div
        className={['tip', tip?.cues && 'rich', tip?.placed && 'placed'].filter(Boolean).join(' ')}
        id="tip"
        aria-hidden={tip?.cues ? true : undefined}
        style={tip ? { display: 'block', left: tip.left + 'px', top: tip.top + 'px' } : { display: 'none' }}
      >
        {tip?.cues ? <RichTip tip={tip} /> : tip?.text}
      </div>
      <div className="tools">
        <button id="zin" aria-label={t('map.zoomIn')} title={t('map.zoomIn')} onClick={() => zoomCentre(0.66)}>
          +
        </button>
        <button id="zout" aria-label={t('map.zoomOut')} title={t('map.zoomOut')} onClick={() => zoomCentre(1.5)}>
          −
        </button>
        <button id="zre" aria-label={t('map.reset')} title={t('map.reset')} style={{ fontSize: 15 }} onClick={props.onReset}>
          ⤢
        </button>
        {props.relief && (
          <button
            id="zrel"
            aria-label={t('map.relief')}
            title={t('map.relief')}
            aria-pressed={props.relief.on}
            onClick={props.relief.onToggle}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M2 19 9 7l4 6.5L15.5 10 22 19Z" fill="currentColor" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * A clip path of the country's outline. One path per unit: outline paths may start with a
 * relative move, so they cannot be joined. Callers make the id with `useId` (escaped: its
 * characters are not safe inside url(#…)).
 */
function OutlineClip({ id, outline }: { id: string; outline: { id: string; path: string }[] }) {
  return (
    <clipPath id={id}>
      {outline.map((l) => (
        <path key={l.id} d={l.path} />
      ))}
    </clipPath>
  );
}

/** The patterns of the zone overlay: a second, non-colour channel, drawn at screen size. */
const ZONE_PATTERNS: Record<LandZone['pattern'], React.ReactNode> = {
  dots: <circle cx="6" cy="6" r="1.3" />,
  peaks: <path d="M3 9 6 4 9 9" fill="none" />,
  hatch: <path d="M0 12 12 0" fill="none" />,
};

/**
 * The landscape zones: semi-transparent hue fills with a pattern over them, clipped to the
 * outline (polygons may run past the border), their names above. Hidden outside the `land`
 * set, but rendered so the layer keeps its place; never hit-tested (the departments below
 * answer taps, the service finds the zone).
 */
function LandLayer({
  state,
  geometry,
  flash,
  outline,
  show,
}: {
  state: MapState;
  geometry: Geometry | null;
  flash: string | null;
  outline: { id: string; path: string }[];
  show: boolean;
}) {
  const { ix, z } = state;
  const uid = useId().replace(/[^\w-]/g, '');
  const clip = 'landClip' + uid;
  const ds = useMemo(
    () => (geometry ? ix.landZones.map((zone) => zonePath(zone, geometry.projection.project)) : []),
    [geometry, ix.landZones],
  );
  // With a zone selected in Learn, the others fade so the selection reads on the map.
  const anySelected = ix.landZones.some((zone) => landZoneStyle(state, zone.id, flash).selected);
  return (
    <g id="lnd" aria-hidden="true" style={hidden(show)}>
      <defs>
        <OutlineClip id={clip} outline={outline} />
        {ix.landZones.map((zone) => (
          <pattern
            key={zone.id}
            id={`lzp${uid}${zone.id}`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
            patternTransform={`scale(${1 / z})`}
            fill="var(--ink)"
            stroke="var(--ink)"
            strokeWidth="1"
          >
            {ZONE_PATTERNS[zone.pattern]}
          </pattern>
        ))}
      </defs>
      <g clipPath={`url(#${clip})`}>
        {ix.landZones.map((zone, i) => {
          const st = landZoneStyle(state, zone.id, flash);
          if (!geometry) return null;
          return (
            <g key={zone.id} style={hidden(st.show)} opacity={anySelected && !st.selected ? 0.4 : undefined}>
              <path className={st.selected ? 'lz sel' : 'lz'} data-z={zone.id} d={ds[i]} fillRule="evenodd" style={{ fill: st.fill }} />
              <path d={ds[i]} fillRule="evenodd" fill={`url(#lzp${uid}${zone.id})`} stroke="none" opacity={0.3} pointerEvents="none" />
            </g>
          );
        })}
      </g>
      <g className="lab" fontSize={15 / z} strokeWidth={4 / z}>
        {geometry &&
          ix.landZones.map((zone) => {
            const [x, y] = geometry.projection.project(zone.labelAt[0], zone.labelAt[1]);
            return (
              <text key={zone.id} className="lzl" data-z={zone.id} x={x} y={y} style={hidden(landZoneStyle(state, zone.id, flash).show)}>
                {zone.name}
              </text>
            );
          })}
      </g>
    </g>
  );
}

/**
 * The relief image, placed with the country's affine (`services/geo/relief.ts`), clipped to the
 * outline and multiplied over the fills below it, so region and answer colours keep their meaning.
 * Rendered only while shown, so the image is fetched on the first use; memoized, as its props
 * (country data, the geometry's affine) stay the same while the map pans and zooms.
 */
const ReliefLayer = memo(function ReliefLayer({
  relief,
  affine,
  outline,
}: {
  relief: Relief;
  affine: number[][];
  outline: { id: string; path: string }[];
}) {
  // useId's characters (colons, guillemets) are not safe inside url(#…).
  const clip = 'reliefClip' + useId().replace(/[^\w-]/g, '');
  const [u0, v0, u1, v1] = relief.bounds;
  return (
    <g id="relief" aria-hidden="true">
      <OutlineClip id={clip} outline={outline} />
      <g clipPath={`url(#${clip})`}>
        <image
          href={relief.href}
          x={u0}
          y={v0}
          width={u1 - u0}
          height={v1 - v0}
          preserveAspectRatio="none"
          transform={`matrix(${reliefMatrix(affine).join(' ')})`}
        />
      </g>
    </g>
  );
});

/** A distance answer: a line from the tap to the place, coloured by the outcome, and its name. */
function DistanceMark({ state, geometry }: { state: MapState; geometry: Geometry }) {
  const { ix, round, z } = state;
  const r = round!;
  const guess = r.guess!;
  const target = ix.cityById[r.current!] || ix.riverTownById[r.current!];
  const [tx, ty] = geometry.pos[r.current!];
  const color = OUTCOME_COLORS[r.outcome];
  return (
    <>
      <line x1={guess.x} y1={guess.y} x2={tx} y2={ty} stroke={color} strokeWidth={2 / z} strokeDasharray="0" />
      <circle cx={guess.x} cy={guess.y} fill="var(--ink)" r={4 / z} />
      <circle cx={tx} cy={ty} fill={color} stroke="var(--card)" r={7 / z} />
      <g className="lab">
        <text x={tx} y={ty} fontSize={13 / z} strokeWidth={3 / z} dy={-12 / z}>
          {target.name}
        </text>
      </g>
    </>
  );
}

/** A ring of constant screen size around a place, with its name. */
function AnchorMark({ at, name, z }: { at: [number, number]; name: string; z: number }) {
  const [x, y] = at;
  return (
    <g className="anchor">
      <circle cx={x} cy={y} r={8 / z} className="ring-halo" strokeWidth={6 / z} />
      <circle cx={x} cy={y} r={8 / z} className="ring" strokeWidth={2.5 / z} />
      <text x={x} y={y} dx={12 / z} dy={4 / z}>
        {name}
      </text>
    </g>
  );
}

/** The rich tip: the province, then its cues with thumbnails. */
function RichTip({ tip }: { tip: Tip }) {
  return (
    <>
      <b className="tip-title">{tip.text}</b>
      {tip.cues!.length === 0 ? (
        <span className="tip-none">{t('info.noCues')}</span>
      ) : (
        tip.cues!.map((c, i) => (
          <span key={c.id} className={['tip-cue', c.selected && 'sel', i === 0 && c.photo && 'hero'].filter(Boolean).join(' ')}>
            {i === 0 && c.photo ? (
              <img
                src={c.photo}
                alt=""
                width={280}
                height={186}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.visibility = 'hidden';
                }}
              />
            ) : c.thumb ? (
              <img
                src={c.thumb}
                alt=""
                width={56}
                height={42}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.visibility = 'hidden';
                }}
              />
            ) : (
              <i className="tip-noimg"></i>
            )}
            <span>
              {c.name}
              <small>{c.typical ? t('info.cueTypical') : t('info.cueAlso')}</small>
            </span>
          </span>
        ))
      )}
      {!!tip.more && <span className="tip-more">{t(tip.otherCategories ? 'info.metaMore' : 'info.cueMore', { count: tip.more })}</span>}
    </>
  );
}
