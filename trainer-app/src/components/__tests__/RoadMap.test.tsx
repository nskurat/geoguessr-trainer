import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { germany } from '../../data/germany';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../services/practice/settings';
import type { PreferenceStorage } from '../../services/storage/preferences';
import { buildGeometry, landGroups, parseViewBox, type Box } from '../../services/trainer/geometry';
import type { RoadShieldMark } from '../../services/trainer/roadShields';
import { roadViewState } from '../../services/trainer/roadView';
import { newPracticeRound, type PracticeRound } from '../../services/trainer/round';
import { LanguageProvider } from '../../state/LanguageContext';
import { MapView } from '../map/MapView';
import { RoadShields } from '../map/RoadLayer';

const ix = indexCountry(germany, 'en');
const groups = landGroups(germany);
const prefs: PreferenceStorage = { read: () => null, write: () => {} };
const full = parseViewBox(germany.outline.viewBox);
const boxes: Record<string, Box> = Object.fromEntries(
  ix.departments.map((d) => [d.code, { x: 0, y: 0, w: 10, h: 10, cx: 5, cy: 5 }]),
);
const geometry = buildGeometry(ix, boxes);
const size = { width: 800, height: 600 };
const mark = (id: string, at: [number, number] = [100, 100]): RoadShieldMark => ({
  id,
  ref: ix.roadById[id].ref,
  style: 'blue',
  at,
  width: 30,
  height: 18,
});

async function renderRoads(
  patch: Partial<Settings> = {},
  extra: {
    selected?: string | null;
    hovered?: string | null;
    shields?: RoadShieldMark[];
    onKeyDown?: () => void;
    round?: PracticeRound | null;
  } = {},
) {
  const settings = { ...DEFAULT_SETTINGS, set: 'road' as const, ...patch };
  const view = render(
    <LanguageProvider initial="en" preferences={prefs}>
      <MapView
        state={{ ix, settings, round: extra.round ?? null, selected: extra.selected ?? null, z: 1 }}
        groups={groups}
        geometry={geometry}
        view={full}
        hovered={extra.hovered ?? null}
        flash={null}
        tip={null}
        svgRef={createRef()}
        boxRef={createRef()}
        onMeasure={() => {}}
        onResize={() => {}}
        onHover={() => {}}
        onLeave={() => {}}
        onTap={() => {}}
        onZoom={() => {}}
        onPan={() => {}}
        onReset={() => {}}
        road={settings.set === 'road' ? { view: roadViewState(geometry.projection, full, full, size), shields: extra.shields ?? [] } : undefined}
        onKeyDown={extra.onKeyDown}
      />
    </LanguageProvider>,
  );
  await screen.findByRole('button', { name: 'Zoom in' });
  return view;
}

const shown = (els: NodeListOf<Element>) => [...els].filter((e) => (e as HTMLElement).style.display !== 'none');

describe('MapView: roads', () => {
  beforeEach(() => setLanguage('en'));

  it('draws every road once, cased, under the rivers, and only the trunk class at the full view', async () => {
    const { container } = await renderRoads();
    const lines = container.querySelectorAll('#rd .rdl');
    expect(lines).toHaveLength(germany.roads!.roads.length);
    const drawn = shown(lines);
    expect(drawn.length).toBe(germany.roads!.roads.filter((r) => r.class === 1).length);
    expect(drawn.every((g) => g.classList.contains('c1'))).toBe(true);
    expect(lines[0].querySelectorAll('path.rc, path.rk')).toHaveLength(2);
    const layers = [...container.querySelectorAll('#map > g')].map((g) => g.id);
    expect(layers.indexOf('rd')).toBe(layers.indexOf('land') + 1);
    expect(layers.indexOf('rd')).toBeLessThan(layers.indexOf('riv'));
    expect(layers.indexOf('rds')).toBeGreaterThan(layers.indexOf('dotL'));
  });

  it('leaves the map of every other set as it was: no road layers, not focusable', async () => {
    const { container } = await renderRoads({ set: 'dep' });
    expect(container.querySelector('#rd, #rt, #rds, .xh, #roadKeys')).toBeNull();
    expect(container.querySelector('#map')!.hasAttribute('tabindex')).toBe(false);
    expect([...container.querySelectorAll('#map > g')].map((g) => g.id)).toEqual(
      ['land', 'riv', 'rvl', 'tw', 'zl', 'lp', 'nx', 'labD', 'labR', 'cty', 'dotL', 'fx'],
    );
  });

  it('draws the selected road above the rest, highlighted, even when its class is not drawn', async () => {
    const regional = germany.roads!.roads.find((r) => r.class === 2 && geometry.roadById[r.id])!;
    const { container } = await renderRoads({}, { selected: regional.id });
    const lines = [...container.querySelectorAll('#rd .rdl')];
    const last = lines[lines.length - 1] as HTMLElement;
    expect(last.dataset.road).toBe(regional.id);
    expect(last.classList.contains('hi')).toBe(true);
    expect(last.style.display).not.toBe('none');
    expect((last.querySelector('.rk') as SVGPathElement).style.stroke).toBe('var(--road-sel)');
  });

  it('marks the road under the mouse', async () => {
    const { container } = await renderRoads({}, { hovered: 'a7' });
    expect(container.querySelector('.rdl[data-road="a7"]')!.classList.contains('hov')).toBe(true);
  });

  it('puts a shield on each placed road, in its network colour, and drops those of a class no longer shown', async () => {
    const regional = germany.roads!.roads.find((r) => r.class === 2 && geometry.roadById[r.id])!;
    const { container } = await renderRoads({}, { shields: [mark('a7'), mark(regional.id, [150, 150])] });
    const shields = container.querySelectorAll('#rds .sh');
    expect(shields).toHaveLength(1);
    expect(shields[0].classList.contains('blue')).toBe(true);
    expect(shields[0].textContent).toBe('A 7');
    expect(shields[0].getAttribute('transform')).toBe('translate(100 100) scale(1)');
  });

  it('gives the candidates of a find question blank shields in step 2 only', async () => {
    const round = (findStep: 'near' | 'road'): PracticeRound => ({
      ...newPracticeRound(1, ['a7'], () => 0.5),
      current: 'a7',
      decoys: ['a3'],
      findStep,
    });
    const blank = { ...mark('a7'), ref: 'A ?', blank: true as const };
    const near = await renderRoads({ mode: 'practice', kind: 'find' }, { round: round('near'), shields: [blank] });
    expect(near.container.querySelector('.sh[data-road="a7"]')).toBeNull();
    near.unmount();
    const { container } = await renderRoads({ mode: 'practice', kind: 'find' }, { round: round('road'), shields: [blank] });
    const sh = container.querySelector('.sh.blank[data-road="a7"]');
    expect(sh).not.toBeNull();
    expect(sh!.textContent).toBe('A ?');
  });

  it('keeps a shield\'s element when it is placed again, so a new spot moves it rather than rebuilding it', () => {
    const settings = { ...DEFAULT_SETTINGS, set: 'road' as const };
    const state = { ix, settings, round: null, selected: null, z: 1 };
    const roadView = roadViewState(geometry.projection, full, full, size);
    const shields = (marks: RoadShieldMark[]) => (
      <svg>
        <RoadShields marks={marks} state={state} geometry={geometry} roadView={roadView} flash={null} />
      </svg>
    );
    const { container, rerender } = render(shields([mark('a7', [100, 100]), mark('a7', [300, 100])]));
    const before = [...container.querySelectorAll('.sh')];
    rerender(shields([mark('a7', [120, 140]), mark('a7', [320, 140])]));
    const after = [...container.querySelectorAll('.sh')];
    expect(after).toHaveLength(2);
    expect(after[0]).toBe(before[0]);
    expect(after[1]).toBe(before[1]);
    expect(after[0].getAttribute('transform')).toContain('translate(120 140)');
  });

  it('hides the shields with the labels switched off', async () => {
    const { container } = await renderRoads({ labels: 'off' }, { shields: [mark('a7')] });
    expect(container.querySelectorAll('#rds .sh')).toHaveLength(0);
  });

  it('names the towns of the selected road in Learn, and none otherwise', async () => {
    const road = ix.roadById.a7;
    const { container, rerender } = await renderRoads({}, { selected: 'a7' });
    expect([...container.querySelectorAll('#rt text')].map((n) => n.textContent)).toEqual(
      road.towns.map((id) => ix.roadTownById[id].name),
    );
    expect(container.querySelectorAll('#rt circle')).toHaveLength(road.towns.length);
    rerender(<></>);
    const none = await renderRoads({});
    expect(none.container.querySelectorAll('#rt text')).toHaveLength(0);
  });

  it('takes keyboard focus, describes its keys, and shows the crosshair once a key is used', async () => {
    const onKeyDown = vi.fn();
    const { container } = await renderRoads({}, { onKeyDown });
    const map = container.querySelector('#map') as SVGSVGElement;
    expect(map.getAttribute('tabindex')).toBe('0');
    expect(document.getElementById(map.getAttribute('aria-describedby')!)!.textContent).toMatch(/arrow keys/i);
    expect(container.querySelector('.xh')).toBeNull();
    fireEvent.keyDown(map, { key: 'ArrowLeft' });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.xh')).not.toBeNull();
    fireEvent.blur(map);
    expect(container.querySelector('.xh')).toBeNull();
  });

  it('puts the crosshair at the centre of what the screen shows, and takes it away on a pointer press', async () => {
    const { container } = await renderRoads();
    const map = container.querySelector('#map') as SVGSVGElement;
    fireEvent.keyDown(map, { key: '+' });
    const { visible } = roadViewState(geometry.projection, full, full, size);
    const at = (container.querySelector('.xh') as SVGGElement).getAttribute('transform')!;
    expect(at).toContain(`translate(${visible.x + visible.w / 2} ${visible.y + visible.h / 2})`);
    fireEvent.pointerDown(map);
    expect(container.querySelector('.xh')).toBeNull();
  });
});
