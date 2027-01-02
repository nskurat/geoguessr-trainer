import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { france } from '../../data/france';
import { germany } from '../../data/germany';
import { world } from '../../data/world/index';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../services/practice/settings';
import type { PreferenceStorage } from '../../services/storage/preferences';
import { placeLabels } from '../../services/trainer/labelCollision';
import { buildGeometry, landGroups, parseViewBox, type Box } from '../../services/trainer/geometry';
import type { PracticeRound } from '../../services/trainer/round';
import { fakeBoxes, landIx, roundOf } from '../../services/trainer/__tests__/fixtures';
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
        framed={parseViewBox(germany.outline.viewBox)}
        width={0}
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
          framed={parseViewBox(germany.outline.viewBox)}
          width={0}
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

  describe('landscape layer', () => {
    async function renderLand(patch: Partial<Settings>, round: PracticeRound | null = null, flash: string | null = null) {
      const geometry = buildGeometry(landIx, fakeBoxes(landIx));
      const view = render(
        <LanguageProvider initial="en" preferences={prefs}>
          <MapView
            state={{ ix: landIx, settings: { ...DEFAULT_SETTINGS, ...patch }, round, selected: null, z: 1 }}
            groups={landGroups(france)}
            geometry={geometry}
            view={parseViewBox(france.outline.viewBox)}
            framed={parseViewBox(france.outline.viewBox)}
            width={0}
            hovered={null}
            flash={flash}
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
          />
        </LanguageProvider>,
      );
      await screen.findByRole('button', { name: 'Zoom in' });
      return view.container;
    }
    /** Zones are hidden through their wrapper group. */
    const zonesShown = (c: HTMLElement) =>
      [...c.querySelectorAll('#lnd .lz')].filter((e) => (e.parentElement as unknown as HTMLElement).style.display !== 'none');
    const visibleZones = (c: HTMLElement) => zonesShown(c).length;
    const layerShown = (c: HTMLElement) => (c.querySelector('#lnd') as HTMLElement).style.display !== 'none';

    it('hides the layer outside the land set, after the relief and before the rivers', async () => {
      const c = await renderLand({ set: 'dep' });
      expect(layerShown(c)).toBe(false);
      const lnd = c.querySelector('#lnd')!;
      expect(lnd.compareDocumentPosition(c.querySelector('#riv')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(lnd.compareDocumentPosition(c.querySelector('#land')!) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
    });

    it('draws every zone in Learn, clipped, with a department fill that ignores regions', async () => {
      const c = await renderLand({ set: 'land', mode: 'learn' });
      expect(layerShown(c)).toBe(true);
      expect(c.querySelectorAll('#lnd .lz')).toHaveLength(3);
      expect(visibleZones(c)).toBe(3);
      expect(c.querySelector('#lnd [clip-path]')).not.toBeNull();
      expect(c.querySelectorAll('#lnd .lzl')).toHaveLength(3);
      expect((c.querySelector('#land .dep') as HTMLElement).style.fill).toBe('var(--land)');
    });

    it('shows no zone in Practice before the answer, then only the answer zone', async () => {
      const asked = roundOf(['g:a#0'], { current: 'g:a#0' });
      expect(visibleZones(await renderLand({ set: 'land', mode: 'practice', kind: 'find' }, asked))).toBe(0);
      const answered = roundOf(['g:a#0'], { current: null, last: 'g:a#0', outcome: 0 });
      const c = await renderLand({ set: 'land', mode: 'practice', kind: 'find' }, answered);
      expect(zonesShown(c).map((e) => e.getAttribute('data-z'))).toEqual(['a']);
    });

    it('draws the asked example as one dot in name, and its name once answered', async () => {
      const asked = roundOf(['x:e1'], { current: 'x:e1' });
      const c = await renderLand({ set: 'land', mode: 'practice', kind: 'name' }, asked);
      expect(shown(c.querySelectorAll('#lx > g'))).toHaveLength(1);
      expect(shown(c.querySelectorAll('#dotL text')).map((e) => e.textContent)).toEqual([]);
      const done = await renderLand({ set: 'land', mode: 'practice', kind: 'name' }, { ...asked, waiting: true });
      expect(shown(done.querySelectorAll('#dotL text')).map((e) => e.textContent)).toContain('Place e1');
    });

    it('flashes a tapped zone red and no department', async () => {
      const asked = roundOf(['g:a#0'], { current: 'g:a#0' });
      const c = await renderLand({ set: 'land', mode: 'practice', kind: 'find' }, asked, 'g:b');
      const zones = zonesShown(c);
      expect(zones.map((e) => e.getAttribute('data-z'))).toEqual(['b']);
      expect((zones[0] as unknown as HTMLElement).style.fill).toBe('var(--red)');
      expect([...c.querySelectorAll<HTMLElement>('#land .dep')].some((d) => d.style.fill === 'var(--red)')).toBe(false);
    });
  });
});

describe('MapView: Country meta pins and background', () => {
  const wix = indexCountry(world, 'en');
  const wboxes = Object.fromEntries(wix.departments.map((d) => [d.code, { x: 0, y: 0, w: 10, h: 10, cx: 5, cy: 5 }]));

  async function renderWorld(onPick = vi.fn()) {
    const view = render(
      <LanguageProvider initial="en" preferences={prefs}>
        <MapView
          state={{ ix: wix, settings: { ...DEFAULT_SETTINGS, set: 'meta' }, round: null, selected: null, z: 2 }}
          groups={landGroups(world)}
          geometry={buildGeometry(wix, wboxes)}
          view={parseViewBox(world.outline.viewBox)}
          framed={parseViewBox(world.outline.viewBox)}
          width={0}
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
          onPick={onPick}
        />
      </LanguageProvider>,
    );
    await screen.findByRole('button', { name: 'Zoom in' });
    return { ...view, onPick };
  }

  it('draws #bg before #land and #pins after #anc, before #fx, one focusable pin per country in name order', async () => {
    const { container } = await renderWorld();
    const ids = [...container.querySelectorAll('#map > [id]')].map((e) => e.id);
    expect(ids.indexOf('bg')).toBeGreaterThanOrEqual(0);
    expect(ids.indexOf('bg')).toBeLessThan(ids.indexOf('land'));
    expect(ids.indexOf('pins')).toBeGreaterThan(ids.indexOf('anc'));
    expect(ids.indexOf('pins')).toBeLessThan(ids.indexOf('fx'));
    const pins = [...container.querySelectorAll<SVGGElement>('#pins .pin')];
    expect(pins).toHaveLength(Object.keys(world.outline.pins!).length);
    const names = pins.map((p) => p.getAttribute('aria-label')!);
    expect(names).toEqual([...names].sort(new Intl.Collator('en').compare));
    expect(pins[0].getAttribute('tabindex')).toBe('0');
    expect(pins[0].getAttribute('role')).toBe('button');
    expect(container.querySelector('.dep.pin, .pin.dep')).toBeNull();
  });

  it('picks a country on Enter and Space', async () => {
    const { container, onPick } = await renderWorld();
    const pin = container.querySelector<SVGGElement>('#pins .pin')!;
    fireEvent.keyDown(pin, { key: 'Enter' });
    fireEvent.keyDown(pin, { key: ' ' });
    fireEvent.keyDown(pin, { key: 'a' });
    expect(onPick).toHaveBeenCalledTimes(2);
    expect(onPick).toHaveBeenCalledWith(pin.dataset.code);
  });
});
