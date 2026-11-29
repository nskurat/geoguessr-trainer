import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Trainer } from '../../app/Trainer';
import { germany } from '../../data/germany';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import type { PreferenceStorage } from '../../services/storage/preferences';
import { LanguageProvider } from '../../state/LanguageContext';
import { MemoryTrainerStorage } from '../../test/memoryStorage';

const prefs: PreferenceStorage = { read: () => null, write: () => {} };

async function renderRoads(settings: object) {
  const ix = indexCountry(germany, 'en');
  const storage = new MemoryTrainerStorage({ set: 'road', ...settings });
  const view = render(
    <LanguageProvider initial="en" preferences={prefs}>
      <Trainer ix={ix} storage={storage} prefs={null} />
    </LanguageProvider>,
  );
  await screen.findByText('Learn', { selector: 'button' });
  const shown = (id: string) => (view.container.querySelector('#' + id) as HTMLElement).style.display !== 'none';
  return { ...view, ix, storage, shown };
}

const viewBox = (container: HTMLElement) => container.querySelector('#map')!.getAttribute('viewBox')!.split(' ').map(Number);

describe('Trainer: Roads', () => {
  beforeEach(() => setLanguage('en'));
  afterEach(() => vi.restoreAllMocks());

  it('offers the road set in Learn with the picker instead of the Area filter, and selects from the picker', async () => {
    const { container, shown } = await renderRoads({ mode: 'learn' });
    expect(shown('rdselL')).toBe(true);
    expect(shown('scopeL')).toBe(false);
    expect(shown('rdclsL')).toBe(false);
    expect(container.querySelector('#prompt')!.textContent).toMatch(/Tap a road on the map/);
    fireEvent.change(container.querySelector('#rdsel')!, { target: { value: 'a7' } });
    expect(container.querySelector('#prompt .rhead .sh-badge')!.textContent).toBe('A 7');
    expect(container.querySelector('.rdl[data-road="a7"]')!.classList.contains('hi')).toBe(true);
    // Choosing a road zooms to it.
    expect(viewBox(container)[2]).toBeLessThan(parseFloat(germany.outline.viewBox.split(' ')[2]));
    fireEvent.change(container.querySelector('#rdsel')!, { target: { value: 'all' } });
    expect(container.querySelector('#prompt')!.textContent).toMatch(/Tap a road on the map/);
  });

  it('selects the neighbour a chip names, and puts the shields away with the labels off', async () => {
    const { container, storage } = await renderRoads({ mode: 'learn', road: 'a7' });
    fireEvent.click(screen.getByRole('button', { name: 'A 5' }));
    expect(container.querySelector('#prompt .rhead .sh-badge')!.textContent).toBe('A 5');
    expect(container.querySelector('.rdl[data-road="a5"]')!.classList.contains('hi')).toBe(true);
    fireEvent.change(container.querySelector('#labs')!, { target: { value: 'off' } });
    expect(storage.settings).toMatchObject({ labels: 'off' });
    expect(container.querySelectorAll('#rds .sh')).toHaveLength(0);
  });

  it('shows the road filters only in Practice, and keeps the Area filter there', async () => {
    const { shown } = await renderRoads({ mode: 'practice', kind: 'find' });
    expect(shown('rdselL')).toBe(false);
    expect(shown('rdclsL')).toBe(true);
    expect(shown('scopeL')).toBe(true);
    expect(shown('labL')).toBe(false);
  });

  it('asks a find question and announces it; the map zooms and pans from the keyboard', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.3);
    const { container } = await renderRoads({ mode: 'practice', kind: 'find', roadClass: '1' });
    const asked = container.querySelector('#prompt .target .sh-badge')!.textContent!;
    expect(container.querySelector('#live')!.textContent).toBe(`Find the ${asked}.`);
    const map = container.querySelector('#map') as SVGSVGElement;
    const box = viewBox(container);
    fireEvent.keyDown(map, { key: '+' });
    expect(viewBox(container)[2]).toBeLessThan(box[2]);
    const zoomed = viewBox(container);
    fireEvent.keyDown(map, { key: 'ArrowRight' });
    expect(viewBox(container)[0]).toBeGreaterThan(zoomed[0] + 1);
    fireEvent.keyDown(map, { key: '-' });
    expect(viewBox(container)[2]).toBeGreaterThan(zoomed[2]);
  });

  it('treats Enter at a crosshair on a bare spot as a neutral tap: no attempt is charged', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.3);
    const { container, storage } = await renderRoads({ mode: 'practice', kind: 'find', roadClass: '1' });
    const map = container.querySelector('#map') as SVGSVGElement;
    const prompt = container.querySelector('#prompt')!;
    // Far from every road: nothing there, so nothing counts.
    for (let i = 0; i < 12; i++) fireEvent.keyDown(map, { key: 'ArrowRight', shiftKey: true });
    fireEvent.keyDown(map, { key: 'Enter' });
    expect(prompt.querySelector('.fb')!.textContent).toBe('');
    expect(prompt.querySelector('.target small')!.textContent).toMatch(/^Tap/);
    expect(container.querySelector('#live')!.textContent).toMatch(/^Tap/);
    expect(Object.keys(storage.progress)).toHaveLength(0);
  });

  it('plays a name question from the keyboard: the road is highlighted, any digit key answers', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.3);
    const { container, ix, storage } = await renderRoads({ mode: 'practice', kind: 'name', roadClass: '1' });
    const prompt = container.querySelector('#prompt')!;
    const id = container.querySelector('.rdl.hi')!.getAttribute('data-road')!;
    expect(prompt.querySelector('.k')!.textContent).toMatch(/Which road/);
    const buttons = [...prompt.querySelectorAll('.choices button')];
    expect(buttons.length).toBeGreaterThanOrEqual(4);
    const right = buttons.findIndex((b) => b.textContent!.slice(1) === ix.roadById[id].ref);
    expect(right).toBeGreaterThanOrEqual(0);
    fireEvent.keyDown(document.body, { key: String(right + 1) });
    expect(prompt.querySelector('.fb')!.textContent).toBe('Correct!');
    expect(Object.keys(storage.progress)).toEqual([`road|${id}`]);
  });
});
