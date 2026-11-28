import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { germany } from '../../data/germany';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../services/practice/settings';
import type { PreferenceStorage } from '../../services/storage/preferences';
import { buildGeometry, landGroups, parseViewBox, type Box } from '../../services/trainer/geometry';
import { LanguageProvider } from '../../state/LanguageContext';
import { MapView } from '../map/MapView';

const ix = indexCountry(germany, 'en');
const groups = landGroups(germany);
const prefs: PreferenceStorage = { read: () => null, write: () => {} };

function boxes(): Record<string, Box> {
  return Object.fromEntries(ix.departments.map((d) => [d.code, { x: 0, y: 0, w: 10, h: 10, cx: 5, cy: 5 }]));
}

async function renderMap(patch: Partial<Settings>, z = 1, geometry = buildGeometry(ix, boxes())) {
  const onMeasure = vi.fn();
  const onReset = vi.fn();
  const onZoom = vi.fn();
  const view = render(
    <LanguageProvider initial="en" preferences={prefs}>
      <MapView
        state={{ ix, settings: { ...DEFAULT_SETTINGS, ...patch }, round: null, selected: null, z }}
        groups={groups}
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
        onTap={() => {}}
        onZoom={onZoom}
        onPan={() => {}}
        onReset={onReset}
      />
    </LanguageProvider>,
  );
  await screen.findByRole('button', { name: 'Zoom in' });
  return { ...view, onMeasure, onReset, onZoom };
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

  it('zooms with the buttons and resets', async () => {
    const { onZoom, onReset } = await renderMap({ set: 'dep' });
    fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
    expect(onZoom.mock.calls[0][0]).toBe(0.66);
    fireEvent.click(screen.getByRole('button', { name: 'Reset view' }));
    expect(onReset).toHaveBeenCalled();
  });
});
