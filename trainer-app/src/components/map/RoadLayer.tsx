import { useMemo } from 'react';
import type { Geometry } from '../../services/trainer/geometry';
import type { MapState } from '../../services/trainer/mapState';
import type { RoadShieldMark } from '../../services/trainer/roadShields';
import { roadStyle } from '../../services/trainer/roadStyle';
import type { RoadView } from '../../services/trainer/roadView';

const hidden = (show: boolean) => (show ? undefined : { display: 'none' });

interface LinesProps {
  state: MapState;
  geometry: Geometry;
  roadView: RoadView;
  /** The road just tapped wrong. */
  flash: string | null;
  /** The road under the mouse (Learn). */
  hovered: string | null;
}

/**
 * The road lines: each road once, as a dark casing under a light core, drawn when its class is
 * (or a question or the selection asks for it) and on top when it is the one that matters.
 * Strokes keep their screen width (`vector-effect: non-scaling-stroke` in the CSS).
 */
export function RoadLayer({ state, geometry, roadView, flash, hovered }: LinesProps) {
  const styled = useMemo(() => {
    const all = geometry.roads.map((shape) => ({ shape, style: roadStyle(state, roadView, shape, flash) }));
    const top = (s: (typeof all)[number]) => s.style.highlighted || s.style.pulse;
    return [...all.filter((r) => !top(r)), ...all.filter(top)];
  }, [state, geometry, roadView, flash]);
  return (
    <g id="rd" style={hidden(state.settings.set === 'road')}>
      {styled.map(({ shape, style }) => {
        const cls = [
          'rdl',
          'c' + shape.class,
          style.highlighted && 'hi',
          style.faint && 'faint',
          style.flash && 'flash',
          style.pulse && 'pulse',
          style.blink && 'blink',
          hovered === shape.id && 'hov',
        ];
        return (
          <g key={shape.id} className={cls.filter(Boolean).join(' ')} data-road={shape.id} style={hidden(style.drawn)}>
            <path className="rc" d={shape.d} />
            <path className="rk" d={shape.d} style={style.color ? { stroke: style.color } : undefined} />
          </g>
        );
      })}
    </g>
  );
}

/** A road's shield: a rounded plate in the sign's colour with the number, the size it is at any zoom. */
export function RoadShield({ mark, z }: { mark: RoadShieldMark; z: number }) {
  const { width, height } = mark;
  return (
    <g className={'sh ' + mark.style + (mark.blank ? ' blank' : '')} data-road={mark.id} transform={`translate(${mark.at[0]} ${mark.at[1]}) scale(${1 / z})`}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={4} />
      <text>{mark.ref}</text>
    </g>
  );
}

/** The shields placed for this view, those of roads that still wear one. */
export function RoadShields({
  marks,
  state,
  geometry,
  roadView,
  flash,
}: Pick<LinesProps, 'state' | 'geometry' | 'roadView' | 'flash'> & { marks: RoadShieldMark[] }) {
  const { set } = state.settings;
  // A shield keeps its element (key: road and its count along it) when it is placed again, so
  // nothing is rebuilt; a road's style is read once, however many shields it wears.
  const count = new Map<string, number>();
  const wears = new Map<string, boolean>();
  return (
    <g id="rds" className="rsh" style={hidden(set === 'road')}>
      {marks.map((m) => {
        const k = count.get(m.id) ?? 0;
        count.set(m.id, k + 1);
        let on = wears.get(m.id);
        if (on === undefined) {
          const shape = geometry.roadById[m.id];
          // The view moved on since the shields were placed: a class no longer shown loses its shields at once.
          const style = shape && roadStyle(state, roadView, shape, flash);
          on = !!style && (style.shield || style.blank);
          wears.set(m.id, on);
        }
        if (!on) return null;
        return <RoadShield key={m.id + '#' + k} mark={m} z={state.z} />;
      })}
    </g>
  );
}

/** The towns of the selected road: dots with their names, as a river's towns are. */
export function RoadTowns({ state, geometry }: { state: MapState; geometry: Geometry }) {
  const { ix, settings, selected, z } = state;
  const road = settings.set === 'road' && settings.mode === 'learn' && selected ? ix.roadById[selected] : undefined;
  const towns = road ? road.towns.map((id) => ix.roadTownById[id]).filter((town) => town && geometry.roadTownPos[town.id]) : [];
  return (
    <g id="rt" className="lab cty" fontSize={12 / z} strokeWidth={3 / z}>
      {towns.map((town) => (
        <circle key={'d' + town.id} data-t={town.id} cx={geometry.roadTownPos[town.id][0]} cy={geometry.roadTownPos[town.id][1]} r={3.6 / z} strokeWidth={1.5 / z} />
      ))}
      {towns.map((town) => (
        <text key={'n' + town.id} data-t={town.id} x={geometry.roadTownPos[town.id][0]} y={geometry.roadTownPos[town.id][1]} dx={7 / z}>
          {town.name}
        </text>
      ))}
    </g>
  );
}
