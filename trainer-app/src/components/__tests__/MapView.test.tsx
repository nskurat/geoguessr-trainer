import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { france } from '../../data/france';
import { germany } from '../../data/germany';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../services/practice/settings';
import type { PreferenceStorage } from '../../services/storage/preferences';
import { placeLabels } from '../../services/trainer/labelCollision';
import { buildGeometry, landGroups, parseViewBox, type Box } from '../../services/trainer/geometry';
import { LanguageProvider } from '../../state/LanguageContext';
import { MapView } from '../map/MapView';

const ix = indexCountry(germany, 'en');
const groups = landGroups(germany);
const prefs: PreferenceStorage = { read: () => null, write: () => {} };

function boxes(): Record<string, Box> {
  return Object.fromEntries(ix.departments.map((d) => [d.code, { x: 0, y: 0, w: 10, h: 10, cx: 5, cy: 5 }]));
}

async function renderMap(
  patch: Partial<Settings>,
  z = 1,
  geometry = buildGeometry(ix, boxes()),
  relief?: { on: boolean; onToggle: () => void },
  index = ix,
) {
  const onMeasure = vi.fn();
  const onReset = vi.fn();
  const onZoom = vi.fn();
  const onTap = vi.fn();
  const view = render(
    <LanguageProvider initial="en" preferences={prefs}>
      <MapView
        state={{ ix: index, settings: { ...DEFAULT_SETTINGS, ...patch }, round: null, selected: null, z }}
        groups={index === ix ? groups : landGroups(france)}
        geometry={geometry}
        view={parseViewBox(germany.outline.viewBox)}
        hovered={null}
        flash={null}
        tip={null}
        svgRef={createRef()}
        boxRef={createRef()}
        onMeasure={onMeasure}
        onResize={() => {}}
        onHover={() => {}}
        onLeave={() => {}}
        onTap={onTap}
        onZoom={onZoom}
        onPan={() => {}}
        onReset={onReset}
        relief={relief}
      />
    </LanguageProvider>,
  );
  await screen.findByRole('button', { name: 'Zoom in' });
  return { ...view, onMeasure, onReset, onZoom, onTap };
}

const shown = (els: NodeListOf<Element>) => [...els].filter((e) => (e as HTMLElement).style.display !== 'none');

describe('MapView', () => {
  beforeEach(() => setLanguage('en'));

  it('draws every department and reports their boxes', async () => {
    const { container, onMeasure } = await renderMap({ set: 'dep' });
    expect(container.querySelectorAll('#land .dep')).toHaveLength(germany.departments.length);
    expect(Object.keys(onMeasure.mock.calls[0][0])).toHaveLength(germany.departments.length);
    expect((container.querySelector('#msg') as HTMLElement).style.display).toBe('none');
  });

  it('shows the loading message until the map is built', async () => {
    const { container } = await renderMap({ set: 'dep' }, 1, null as never);
    expect((container.querySelector('#msg') as HTMLElement).style.display).toBe('');
    expect(container.querySelector('#msg')!.textContent).toBe('Loading the map…');
  });

  it('keeps hidden layers in the DOM and sizes labels by zoom', async () => {
    const { container } = await renderMap({ set: 'city' }, 2);
    expect((container.querySelector('#riv') as HTMLElement).style.display).toBe('none');
    expect(container.querySelectorAll('#rvl text').length).toBe(germany.rivers.rivers.length);
    expect(shown(container.querySelectorAll('#cty > g'))).toHaveLength(germany.cities.length);
    expect(container.querySelector('#cty')!.getAttribute('font-size')).toBe('6');
    expect(container.querySelector('#cty circle')!.getAttribute('r')).toBe('1.8');
  });

  it('labels only the big cities when zoomed out', async () => {
    const { container } = await renderMap({ set: 'city' }, 1);
    const labelled = shown(container.querySelectorAll('#dotL text')).length;
    expect(labelled).toBe(germany.cities.filter((c) => c.tier === 1).length);
  });

  it('draws every dot name above every dot', async () => {
    const { container } = await renderMap({ set: 'city' }, 2);
    const layers = [...container.querySelectorAll('#map > g')].map((g) => g.id);
    const labels = layers.indexOf('dotL');
    for (const dots of ['cty', 'tw', 'nx']) expect(layers.indexOf(dots)).toBeLessThan(labels);
    expect(container.querySelectorAll('#cty text, #tw text, #nx text')).toHaveLength(0);
    expect(shown(container.querySelectorAll('#dotL text'))).toHaveLength(germany.cities.length);
  });

  it('fades out region labels that collide, keeping them in the DOM', async () => {
    // Every fake box has the same centre, so all region labels overlap: one stays.
    const { container } = await renderMap({ set: 'reg' });
    const labels = [...container.querySelectorAll('#labR text')];
    expect(labels).toHaveLength(germany.regions!.length);
    expect(shown(container.querySelectorAll('#labR text'))).toHaveLength(labels.length);
    expect(labels.filter((l) => !l.classList.contains('collide'))).toHaveLength(1);
  });

  it('keeps every tel zone and prefix label in the DOM, hiding colliding ones', async () => {
    const fr = indexCountry(france, 'en');
    const frBoxes = Object.fromEntries(fr.departments.map((d) => [d.code, { x: 0, y: 0, w: 10, h: 10, cx: 5, cy: 5 }]));
    const geometry = buildGeometry(fr, frBoxes);
    const { container } = await renderMap({ set: 'tel' }, 1, geometry, undefined, fr);
    expect(container.querySelectorAll('#zl text')).toHaveLength(geometry.zoneLabels.length);
    expect(container.querySelectorAll('#lp text')).toHaveLength(geometry.prefixLabels.length);
    expect(container.querySelector('#zl')).not.toBeNull();
    expect(container.querySelector('#lp')).not.toBeNull();
    expect(container.querySelectorAll('#zl text.collide').length).toBeGreaterThan(0);
  });

  it('moves or hides the lower-priority of two labels at the same point', () => {
    const a = { key: 'a', x: 50, y: 50, width: 30, height: 30, priority: 2 };
    const b = { key: 'b', x: 50, y: 50, width: 30, height: 30, priority: 1, alternatives: [{ dx: 0, dy: 40 }] };
    const r = placeLabels([b, a]);
    expect(r.moved.a).toBeUndefined();
    expect(r.moved.b).toEqual({ dx: 0, dy: 40 });
    expect(placeLabels([a, { ...b, alternatives: [] }]).hidden.has('b')).toBe(true);
  });

  it('zooms with the buttons and resets', async () => {
    const { onZoom, onReset } = await renderMap({ set: 'dep' });
    fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
    expect(onZoom.mock.calls[0][0]).toBe(0.66);
    fireEvent.click(screen.getByRole('button', { name: 'Reset view' }));
    expect(onReset).toHaveBeenCalled();
  });

  it('zooms in on a double tap, answering only the first tap', async () => {
    const { container, onZoom, onTap } = await renderMap({ set: 'dep' });
    const map = container.querySelector('#map')!;
    const tap = (x: number) => {
      fireEvent.pointerDown(map, { pointerId: 1, clientX: x, clientY: 100 });
      fireEvent.pointerUp(map, { pointerId: 1, clientX: x, clientY: 100 });
    };
    tap(100);
    tap(104);
    expect(onTap).toHaveBeenCalledTimes(1);
    expect(onZoom).toHaveBeenCalledTimes(1);
    expect(onZoom.mock.calls[0][0]).toBe(0.5);
  });

  it('shows no Relief button and no relief layer without the relief prop', async () => {
    const { container } = await renderMap({ set: 'dep' });
    expect(screen.queryByRole('button', { name: 'Relief' })).toBeNull();
    expect(container.querySelector('#relief')).toBeNull();
  });

  it('toggles relief from the map: the button is pressed and the layer is drawn only when on', async () => {
    const onToggle = vi.fn();
    const { container, rerender } = await renderMap({ set: 'riv' }, 1, buildGeometry(ix, boxes()), { on: false, onToggle });
    const button = screen.getByRole('button', { name: 'Relief' });
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(container.querySelector('#relief')).toBeNull();
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledOnce();
    rerender(
      <LanguageProvider initial="en" preferences={prefs}>
        <MapView
          state={{ ix, settings: { ...DEFAULT_SETTINGS, set: 'riv' }, round: null, selected: null, z: 1 }}
          groups={groups}
          geometry={buildGeometry(ix, boxes())}
          view={parseViewBox(germany.outline.viewBox)}
          hovered={null}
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
          relief={{ on: true, onToggle }}
        />
      </LanguageProvider>,
    );
    expect(screen.getByRole('button', { name: 'Relief' }).getAttribute('aria-pressed')).toBe('true');
    const layer = container.querySelector('#relief')!;
    expect(layer.getAttribute('aria-hidden')).toBe('true');
    // Clipped to every unit's outline, drawn after the fills, placed with the country's affine.
    expect(layer.querySelectorAll('clipPath path')).toHaveLength(germany.departments.length);
    expect(container.querySelector('#land')!.compareDocumentPosition(layer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const image = layer.querySelector('image')!;
    expect(image.getAttribute('href')).toBe(germany.relief!.href);
    const [u0, v0, u1, v1] = germany.relief!.bounds;
    expect([image.getAttribute('x'), image.getAttribute('y')]).toEqual([String(u0), String(v0)]);
    expect(Number(image.getAttribute('width'))).toBeCloseTo(u1 - u0, 9);
    expect(Number(image.getAttribute('height'))).toBeCloseTo(v1 - v0, 9);
    const [a, b, c, d, e, f] = germany.outline.affine!.flat();
    expect(image.getAttribute('transform')).toBe(`matrix(${[a, d, -b, -e, c, f].join(' ')})`);
    expect(container.querySelector('#map')!.hasAttribute('data-relief')).toBe(true);
  });
});
