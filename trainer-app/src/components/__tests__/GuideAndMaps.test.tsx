import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { COUNTRIES } from '../../data/countries';
import { peru } from '../../data/peru';
import { world } from '../../data/world/index';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { GuideAndMaps } from '../GuideAndMaps';

const button = (c: HTMLElement) => c.querySelector<HTMLButtonElement>('#guide')!;
const hrefs = (c: HTMLElement) => [...c.querySelectorAll<HTMLAnchorElement>('.maps-row')].map((a) => a.getAttribute('href'));

describe('GuideAndMaps', () => {
  beforeAll(() => {
    // jsdom may lack the dialog methods.
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
      this.open = false;
      this.dispatchEvent(new Event('close'));
    };
  });
  beforeEach(() => setLanguage('en'));

  it('opens the guide first, then every map, each in a new tab', () => {
    const { container } = render(<GuideAndMaps country="peru" ix={indexCountry(peru, 'en')} />);
    expect(container.querySelector('dialog')).toBeNull();
    fireEvent.click(button(container));
    const links = hrefs(container);
    expect(links[0]).toBe('https://www.plonkit.net/peru');
    expect(links.slice(1).sort()).toEqual(peru.maps.map((m) => `https://www.geoguessr.com/maps/${m.id}`).sort());
    for (const a of container.querySelectorAll('dialog a')) {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
      expect(a.getAttribute('aria-label')).toContain('(opens in a new tab)');
    }
  });

  it('closes with the cross and on the backdrop, not on its content', () => {
    const { container } = render(<GuideAndMaps country="peru" ix={indexCountry(peru, 'en')} />);
    fireEvent.click(button(container));
    fireEvent.click(container.querySelector('.maps-body')!);
    expect(container.querySelector('dialog')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(container.querySelector('dialog')).toBeNull();
    fireEvent.click(button(container));
    fireEvent.click(container.querySelector('dialog')!);
    expect(container.querySelector('dialog')).toBeNull();
  });

  it('keeps map names as they are in every language', async () => {
    await act(() => setLanguage('be'));
    const { container } = render(<GuideAndMaps country="peru" ix={indexCountry(peru, 'be')} />);
    expect(button(container).textContent).toBe('Даведнік і карты');
    fireEvent.click(button(container));
    expect(container.textContent).toContain('A Balanced Peru');
    expect(container.textContent).toContain('Раўнамерна па краіне');
  });

  it('shows the guide while the country loads, and only maps on the world page', () => {
    const loading = render(<GuideAndMaps country="peru" ix={null} />);
    fireEvent.click(button(loading.container));
    expect(hrefs(loading.container)).toEqual(['https://www.plonkit.net/peru']);
    loading.unmount();
    const { container } = render(<GuideAndMaps country="world" ix={indexCountry(world, 'en')} />);
    expect(button(container).textContent).toBe('Training maps');
    fireEvent.click(button(container));
    expect(hrefs(container)).toHaveLength(world.maps.length);
  });

  it('every registry guide is an https page', () => {
    for (const c of COUNTRIES) if (c.guide) expect(c.guide.url, c.id).toMatch(/^https:\/\/[^/]+\/\S+$/);
  });
});
