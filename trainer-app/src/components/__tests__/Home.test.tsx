import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Home } from '../../app/Home';
import { TRAINER_COUNTRIES, WORLD } from '../../data/countries';
import world from '../../data/world.json';
import type { PreferenceStorage } from '../../services/storage/preferences';
import { LanguageProvider } from '../../state/LanguageContext';
import type { WorldMapData } from '../../types/geo';

const prefs: PreferenceStorage = { read: () => null, write: () => {} };
const data = world as WorldMapData;

function renderHome(props: Partial<Parameters<typeof Home>[0]> = {}) {
  return render(
    <LanguageProvider initial="en" preferences={prefs}>
      <Home last={null} load={() => Promise.resolve(data)} {...props} />
    </LanguageProvider>,
  );
}

describe('world.json', () => {
  it('has a shape and a pin inside the frame for every registry country', () => {
    const [, , w, h] = data.viewBox.split(' ').map(Number);
    for (const c of TRAINER_COUNTRIES) {
      const entry = data.countries[c.id];
      expect(entry?.d, c.id).toMatch(/^M/);
      expect(entry.x).toBeGreaterThan(0);
      expect(entry.x).toBeLessThan(w);
      expect(entry.y).toBeGreaterThan(0);
      expect(entry.y).toBeLessThan(h);
    }
  });
});

describe('Home', () => {
  it('links every country from the map and from the list, A–Z', async () => {
    const { container } = renderHome();
    await screen.findByRole('group', { name: 'World map: the countries you can study are lit' });
    expect(document.title).toBe('GeoGuessr map trainer');
    for (const c of TRAINER_COUNTRIES) expect(container.querySelector(`#wm-${c.id}`)?.getAttribute('href')).toBe(`?country=${c.id}`);
    const cards = [...container.querySelectorAll('#homeList a')];
    const names = cards.map((a) => a.textContent);
    expect(names).toEqual(TRAINER_COUNTRIES.map((c) => c.name.en).sort((a, b) => a.localeCompare(b, 'en')));
    expect(cards.map((a) => a.getAttribute('href'))).toContain('?country=peru');
  });

  it('lights a country in both places and names it on the map when pointed at', async () => {
    const { container } = renderHome();
    await screen.findByRole('group', { name: /World map/ });
    fireEvent.pointerEnter(container.querySelector('#wm-peru')!);
    expect(container.querySelector('#wm-peru')?.classList.contains('on')).toBe(true);
    expect(container.querySelector('.home-card.on')?.textContent).toBe('Peru');
    expect(container.querySelector('.wm-name')?.textContent).toBe('Peru');
    fireEvent.pointerLeave(container.querySelector('#wm-peru')!);
    expect(container.querySelector('.wm-name')).toBeNull();
    fireEvent.focus(screen.getByText('France').closest('a')!);
    expect(container.querySelector('#wm-france')?.classList.contains('on')).toBe(true);
  });

  it('zooms towards the crowded pins and back, and parts their hit circles', async () => {
    const { container } = renderHome();
    const map = await screen.findByRole('group', { name: /World map/ });
    const box = () => map.getAttribute('viewBox')!.split(' ').map(Number);
    const whole = box();
    for (const times of [2, 4, 8]) {
      fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
      const [x, y, w, h] = box();
      expect(w).toBe(whole[2] / times);
      for (const id of ['czechia', 'slovakia', 'poland', 'germany']) {
        const pin = data.countries[id];
        expect(pin.x > x && pin.x < x + w && pin.y > y && pin.y < y + h, `${id} ×${times}`).toBe(true);
      }
    }
    const hit = (id: string) => Number(container.querySelector(`#wm-${id} .wm-hit`)!.getAttribute('r'));
    const [a, b] = [data.countries.czechia, data.countries.slovakia];
    expect(hit('czechia') + hit('slovakia')).toBeLessThanOrEqual(Math.hypot(a.x - b.x, a.y - b.y) + 1e-9);
    fireEvent.click(screen.getByRole('button', { name: 'Reset view' }));
    expect(box()).toEqual(whole);
  });

  it('brings a country tabbed to into the zoomed view', async () => {
    const { container } = renderHome();
    const map = await screen.findByRole('group', { name: /World map/ });
    for (let i = 0; i < 3; i++) fireEvent.click(screen.getByRole('button', { name: 'Zoom in' }));
    fireEvent.focus(container.querySelector('#wm-australia')!);
    const [x, y, w, h] = map.getAttribute('viewBox')!.split(' ').map(Number);
    const pin = data.countries.australia;
    expect(pin.x > x && pin.x < x + w && pin.y > y && pin.y < y + h).toBe(true);
  });

  it('offers the world page apart from the countries, and marks it when opened last', async () => {
    const { container, unmount } = renderHome();
    await screen.findByRole('group', { name: /World map/ });
    const meta = container.querySelector('#homeMeta');
    expect(meta?.getAttribute('href')).toBe(`?country=${WORLD!.id}`);
    expect(meta?.textContent).toContain(WORLD!.name.en);
    expect(container.querySelector('#homeList #homeMeta')).toBeNull();
    expect(container.querySelector('#wm-world')).toBeNull();
    expect(meta?.querySelector('.home-last')).toBeNull();
    unmount();
    const again = renderHome({ last: WORLD!.id });
    await screen.findByRole('group', { name: /World map/ });
    expect(again.container.querySelector('#homeMeta .home-last')?.textContent).toBe('Continue');
  });

  it('marks the country opened last', async () => {
    renderHome({ last: 'germany' });
    expect((await screen.findByText('Continue')).closest('a')?.getAttribute('href')).toBe('?country=germany');
  });

  it('keeps the list when the map fails to load', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { container } = renderHome({ load: () => Promise.reject(new Error('offline')) });
    await screen.findByText('The world map could not load. The countries are listed below.');
    expect(container.querySelectorAll('#homeList a')).toHaveLength(TRAINER_COUNTRIES.length);
    error.mockRestore();
  });
});
