import { useEffect, useEffectEvent, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { CountryEntry } from '../../data/countries';
import { t } from '../../i18n';
import type { ViewBox } from '../../services/trainer/geometry';
import { keepInside, nearestGaps, zoomAround } from '../../services/trainer/view';
import { useLanguage } from '../../state/LanguageContext';
import type { WorldMapData } from '../../types/geo';

interface Props {
  world: WorldMapData;
  /** The trainer's countries, in the order they are drawn and tabbed through. */
  countries: CountryEntry[];
  /** Each country's link. */
  href: (id: string) => string;
  /** The country pointed at or focused, here or in the list; it is lit and named. */
  active: string | null;
  onActive: (id: string | null) => void;
}

/** How far the map zooms in: on a phone, enough to part Czechia, Slovakia and Poland. */
const MAX_ZOOM = 12;
/** A press that moves further than this (px) is a drag, not a click. */
const DRAG_PX = 5;

/**
 * The world in muted land with the trainer's countries lit, each a link to its trainer. A pin
 * on every one keeps the small ones (Guatemala, Ecuador) findable and easy to hit; the name
 * shows beside the pin of the country pointed at or focused. Buttons, a pinch, Ctrl + wheel or a
 * double click on empty map zoom in, a drag pans; a plain wheel still scrolls the page.
 */
export function WorldMap({ world, countries, href, active, onActive }: Props) {
  const { lang } = useLanguage();
  const shown = countries.filter((c) => world.countries[c.id]);
  const named = active ? shown.find((c) => c.id === active) : undefined;
  const pin = named && world.countries[named.id];
  const full = useMemo<ViewBox>(() => {
    const [x, y, w, h] = world.viewBox.split(' ').map(Number);
    return { x, y, w, h };
  }, [world]);
  const [view, setView] = useState(full);
  /** Map units per unit of the whole map: keeps pins, strokes and the name their size on screen. */
  const k = view.w / full.w;
  const gaps = nearestGaps(shown.map((c) => world.countries[c.id]));

  const svgRef = useRef<SVGSVGElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  /** Whether the press became a drag or a pinch, so the click after it opens nothing. */
  const moved = useRef(false);

  const zoomTo = (factor: number, pt: { x: number; y: number }) =>
    setView((v) => keepInside(zoomAround(v, full, factor, pt, MAX_ZOOM), full));
  const zoomAtScreen = (factor: number, clientX: number, clientY: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    if (!r.width || !r.height) return;
    setView((v) => {
      const pt = { x: v.x + ((clientX - r.left) / r.width) * v.w, y: v.y + ((clientY - r.top) / r.height) * v.h };
      return keepInside(zoomAround(v, full, factor, pt, MAX_ZOOM), full);
    });
  };
  /**
   * The + button centres on a country, so pressing on never ends in empty sea: from the whole map
   * on the closest pins (the ones hard to hit), then on the pin in view nearest the middle.
   */
  const zoomIn = () => {
    const mid = { x: view.x + view.w / 2, y: view.y + view.h / 2 };
    const pins = shown.map((c) => world.countries[c.id]);
    const off = (p: { x: number; y: number }) => Math.hypot(p.x - mid.x, p.y - mid.y);
    const inView = pins.filter((p) => Math.abs(p.x - mid.x) <= view.w / 2 && Math.abs(p.y - mid.y) <= view.h / 2);
    const to = (k === 1 ? pins[gaps.indexOf(Math.min(...gaps))] : inView.sort((a, b) => off(a) - off(b))[0]) ?? mid;
    setView((v) => {
      const next = zoomAround(v, full, 0.5, mid, MAX_ZOOM);
      return keepInside({ ...next, x: to.x - next.w / 2, y: to.y - next.h / 2 }, full);
    });
  };

  const onWheel = useEffectEvent((e: WheelEvent) => {
    // A trackpad pinch arrives as Ctrl + wheel.
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    zoomAtScreen(Math.exp(e.deltaY * 0.01), e.clientX, e.clientY);
  });
  useEffect(() => {
    const svg = svgRef.current!;
    const listener = (e: WheelEvent) => onWheel(e);
    svg.addEventListener('wheel', listener, { passive: false });
    return () => svg.removeEventListener('wheel', listener);
  }, []);

  const down = (e: PointerEvent) => {
    if (e.isPrimary) {
      pointers.current.clear();
      moved.current = false;
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const was = pointers.current.get(e.pointerId);
    if (!was) return;
    // The button was released outside the map.
    if (e.pointerType === 'mouse' && e.buttons === 0) {
      pointers.current.delete(e.pointerId);
      return;
    }
    const now = { x: e.clientX, y: e.clientY };
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    if (!other && !moved.current && Math.hypot(now.x - was.x, now.y - was.y) < DRAG_PX) return;
    if (!moved.current) {
      moved.current = true;
      // Only now: capturing on press would take the click away from the link.
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    pointers.current.set(e.pointerId, now);
    if (other) {
      const d = Math.hypot(now.x - other.x, now.y - other.y);
      const before = Math.hypot(was.x - other.x, was.y - other.y);
      if (d && before) zoomAtScreen(before / d, (now.x + other.x) / 2, (now.y + other.y) / 2);
      return;
    }
    const { width } = e.currentTarget.getBoundingClientRect();
    if (!width) return;
    setView((v) => keepInside({ ...v, x: v.x - ((now.x - was.x) * v.w) / width, y: v.y - ((now.y - was.y) * v.w) / width }, full));
  };
  const up = (e: PointerEvent) => pointers.current.delete(e.pointerId);

  /** Tabbing to a country outside the zoomed view brings it in. */
  const reveal = (x: number, y: number) =>
    setView((v) =>
      x >= v.x && x <= v.x + v.w && y >= v.y && y <= v.y + v.h ? v : keepInside({ ...v, x: x - v.w / 2, y: y - v.h / 2 }, full),
    );
  const nameOnLeft = pin && pin.x > view.x + view.w - 140 * k;
  return (
    <>
      <svg
        ref={svgRef}
        className={k < 1 ? 'world zoomed' : 'world'}
        id="world"
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        style={{ '--k': k } as CSSProperties}
        role="group"
        aria-label={t('home.mapLabel')}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // `detail` is 0 for a click from the keyboard.
          if (moved.current && e.detail > 0) e.preventDefault();
        }}
        onDoubleClick={(e) => {
          if (!(e.target as Element).closest('a')) zoomAtScreen(0.5, e.clientX, e.clientY);
        }}
      >
        <path className="wm-sea" d={world.sphere} />
        <path className="wm-land" d={world.land} />
        {shown.map((c, i) => {
          const { d, x, y } = world.countries[c.id];
          return (
            <a
              key={c.id}
              id={`wm-${c.id}`}
              className={c.id === active ? 'wm-c on' : 'wm-c'}
              href={href(c.id)}
              aria-label={c.name[lang]}
              onPointerEnter={() => onActive(c.id)}
              onPointerLeave={() => onActive(null)}
              onFocus={() => {
                onActive(c.id);
                reveal(x, y);
              }}
              onBlur={() => onActive(null)}
            >
              <path className="wm-shape" d={d} />
              <circle className="wm-hit" cx={x} cy={y} r={Math.min(12 * Math.sqrt(k), gaps[i] / 2)} />
              <circle className="wm-pin" cx={x} cy={y} r={3.2 * k} />
            </a>
          );
        })}
        {named && pin && (
          <text
            className="wm-name"
            aria-hidden="true"
            x={nameOnLeft ? pin.x - 9 * k : pin.x + 9 * k}
            y={pin.y + 4 * k}
            textAnchor={nameOnLeft ? 'end' : 'start'}
          >
            {named.name[lang]}
          </text>
        )}
      </svg>
      <div className="wm-tools">
        <button id="wmIn" aria-label={t('map.zoomIn')} title={t('map.zoomIn')} onClick={zoomIn}>
          +
        </button>
        <button
          id="wmOut"
          aria-label={t('map.zoomOut')}
          title={t('map.zoomOut')}
          onClick={() => zoomTo(2, { x: view.x + view.w / 2, y: view.y + view.h / 2 })}
        >
          −
        </button>
        <button id="wmReset" aria-label={t('map.reset')} title={t('map.reset')} style={{ fontSize: 15 }} onClick={() => setView(full)}>
          ⤢
        </button>
      </div>
    </>
  );
}
