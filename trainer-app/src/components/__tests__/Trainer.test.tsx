import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Trainer } from '../../app/Trainer';
import { france } from '../../data/france';
import { poland } from '../../data/poland';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import type { PreferenceStorage } from '../../services/storage/preferences';
import { LanguageProvider } from '../../state/LanguageContext';
import { MemoryTrainerStorage } from '../../test/memoryStorage';
import type { Country } from '../../types/geo';

const prefs: PreferenceStorage = { read: () => null, write: () => {} };

async function renderTrainer(country: Country, settings: object, storage = new MemoryTrainerStorage(settings)) {
  const ix = indexCountry(country, 'en');
  const view = render(
    <LanguageProvider initial="en" preferences={prefs}>
      <Trainer ix={ix} storage={storage} prefs={null} />
    </LanguageProvider>,
  );
  await screen.findByText('Learn', { selector: 'button' });
  return { ...view, storage, ix };
}

const visible = (els: Iterable<Element>) =>
  [...els].filter((e) => (e as HTMLElement).style.display !== 'none').map((e) => e.textContent);

describe('Trainer', () => {
  beforeEach(() => setLanguage('en'));
  afterEach(() => vi.useRealTimers());

  it('builds the map and shows the learn panel', async () => {
    const { container } = await renderTrainer(france, { set: 'reg', mode: 'learn' });
    expect((container.querySelector('#msg') as HTMLElement).style.display).toBe('none');
    expect(container.querySelectorAll('#land .dep')).toHaveLength(france.departments.length);
    expect(visible(container.querySelectorAll('#labR text'))).toContain('Bretagne');
    const prompt = container.querySelector('#prompt')!.textContent!;
    expect(prompt).toContain('Regions');
    expect(container.querySelector('#detail')!.textContent).toBe('');
    expect(document.title).toContain('France');
  });

  it('switches the study set from the header and re-labels the map', async () => {
    const { container, storage } = await renderTrainer(france, { set: 'reg' });
    fireEvent.click(screen.getByRole('button', { name: france.copy.en.setLabels.dep! }));
    expect(visible(container.querySelectorAll('#labR text'))).toEqual([]);
    expect(visible(container.querySelectorAll('#labD text'))).toContain('29');
    expect(storage.settings).toMatchObject({ set: 'dep' });
    // The Area filter shows for departments of a country with regions.
    expect((container.querySelector('#scopeL') as HTMLElement).style.display).toBe('');
  });

  it('hides the Area filter for a country without regions', async () => {
    const { container } = await renderTrainer(poland, { set: 'dep' });
    expect((container.querySelector('#scopeL') as HTMLElement).style.display).toBe('none');
  });

  it('toggles relief on the Learn map, saves it, and hides it in Practice', async () => {
    const { container, storage } = await renderTrainer(france, { set: 'riv', mode: 'learn' });
    fireEvent.click(screen.getByRole('button', { name: 'Relief' }));
    expect(storage.settings).toMatchObject({ relief: true });
    expect(container.querySelector('#relief image')).not.toBeNull();
    expect(container.querySelector('.credits + .credits')!.textContent).toContain('Natural Earth');
    fireEvent.click(screen.getByRole('button', { name: 'Practice' }));
    expect(screen.queryByRole('button', { name: 'Relief' })).toBeNull();
    expect(container.querySelector('#relief')).toBeNull();
    // The choice is kept for the next visit to Learn.
    fireEvent.click(screen.getByRole('button', { name: 'Learn' }));
    expect(container.querySelector('#relief image')).not.toBeNull();
  });

  it('has no Relief button for a country without a relief layer', async () => {
    await renderTrainer({ ...poland, relief: undefined }, { set: 'dep' });
    expect(screen.queryByRole('button', { name: 'Relief' })).toBeNull();
  });

  it('selects from the chips in the side column and shows the card below the map', async () => {
    const { container } = await renderTrainer(poland, { set: 'nom' });
    const second = poland.namePatterns[1];
    fireEvent.click(screen.getByRole('button', { name: second.label }));
    expect(container.querySelector('#detail h3')!.textContent).toBe(second.label);
  });

  it('plays a name-it round from the keyboard: two misses, then Next', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.3);
    const { container, storage } = await renderTrainer(france, { set: 'reg', mode: 'practice', kind: 'name', size: '10' });
    const prompt = container.querySelector('#prompt')!;
    const asked = [...container.querySelectorAll<SVGPathElement>('#land .dep')].find((p) => p.style.fill === 'var(--blue)')!;
    const answer = france.regions!.find((r) => r.codes.includes(asked.dataset.code!))!.name;
    const keys = [...prompt.querySelectorAll('.choices button')]
      .map((b, i) => [b.textContent!.slice(1), String(i + 1)])
      .filter(([name]) => name !== answer)
      .map(([, key]) => key);
    fireEvent.keyDown(document.body, { key: keys[0] });
    expect(prompt.querySelector('.fb')!.textContent).toMatch(/^Not /);
    fireEvent.keyDown(document.body, { key: keys[1] });
    expect(prompt.querySelector('.fb')!.textContent).toBe(`It was ${answer}`);
    expect(prompt.querySelector('.choices button.ok')!.textContent!.slice(1)).toBe(answer);
    expect(Object.keys(storage.progress)).toHaveLength(1);
    fireEvent.keyDown(document.body, { key: 'Enter' });
    expect(container.querySelector('#nextBtn')).toBeNull();
    expect(prompt.querySelector('.fb')!.textContent).toBe('');
    vi.restoreAllMocks();
  });

  it('leaves the keys of the guide and maps popup alone during a round', async () => {
    const { container } = await renderTrainer(france, { set: 'reg', mode: 'practice', kind: 'name', size: '10' });
    const button = container.querySelector('#guide')!;
    fireEvent.click(button);
    const before = container.querySelector('#prompt')!.innerHTML;
    for (const el of [button, container.querySelector('.maps-row')!]) fireEvent.keyDown(el, { key: '1' });
    expect(container.querySelector('#prompt')!.innerHTML).toBe(before);
  });

  it('moves on by itself after a right answer', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.spyOn(Math, 'random').mockReturnValue(0.3);
    const { container } = await renderTrainer(france, { set: 'reg', mode: 'practice', kind: 'name', size: '10' });
    const prompt = container.querySelector('#prompt')!;
    const seen = container.querySelector('#more .stats span')!.textContent;
    const target = [...container.querySelectorAll<SVGPathElement>('#land .dep')].find((p) => p.style.fill === 'var(--blue)')!;
    const region = france.regions!.find((r) => r.codes.includes(target.dataset.code!))!;
    const right = [...prompt.querySelectorAll<HTMLButtonElement>('.choices button')].find((b) => b.textContent!.endsWith(region.name))!;
    fireEvent.click(right);
    expect(prompt.querySelector('.fb')!.textContent).toBe('Correct!');
    await act(async () => {
      vi.advanceTimersByTime(600);
    });
    expect(prompt.querySelector('.fb')!.textContent).toBe('');
    expect(container.querySelector('#more .stats span')!.textContent).not.toBe(seen);
    vi.restoreAllMocks();
  });

  it('asks before resetting progress', async () => {
    const storage = new MemoryTrainerStorage({ set: 'dep' }, { 'dep|29': { box: 4, seenAt: 1 }, 'reg|BRE': { box: 1, seenAt: 1 } });
    await renderTrainer(france, { set: 'dep' }, storage);
    const button = screen.getByRole('button', { name: 'Reset progress' });
    fireEvent.click(button);
    expect(button.textContent).toContain(france.copy.en.setLabels.dep);
    fireEvent.click(button);
    expect(storage.progress).toEqual({ 'reg|BRE': { box: 1, seenAt: 1 } });
  });
});
