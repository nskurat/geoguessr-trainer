import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { france } from '../../data/france';
import { kenya } from '../../data/kenya';
import { peru } from '../../data/peru';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../services/practice/settings';
import type { Country } from '../../types/geo';
import { ControlBar } from '../ControlBar';

function renderBar(country: Country, patch: Partial<Settings>) {
  const handlers = { onMode: vi.fn(), onKind: vi.fn(), onFilter: vi.fn() };
  const view = render(<ControlBar ix={indexCountry(country, 'en')} settings={{ ...DEFAULT_SETTINGS, ...patch }} {...handlers} />);
  const shown = (id: string) => (view.container.querySelector('#' + id) as HTMLElement).style.display !== 'none';
  return { ...view, ...handlers, shown };
}

describe('ControlBar', () => {
  beforeEach(() => setLanguage('en'));

  it('shows the question types in practice only, with the set’s kinds', () => {
    expect(renderBar(france, { set: 'dep', mode: 'learn' }).shown('kindSeg')).toBe(false);
    const { container } = renderBar(france, { set: 'riv', mode: 'practice' });
    const kinds = [...container.querySelectorAll<HTMLElement>('#kindSeg button')];
    expect(kinds.filter((b) => b.style.display !== 'none').map((b) => b.dataset.v)).toEqual(['find', 'name', 'town']);
  });

  it('offers the exact-code question types on the area-code set and reports them as exact', () => {
    const bar = renderBar(france, { set: 'tel', mode: 'practice' });
    const kinds = [...bar.container.querySelectorAll<HTMLElement>('#kindSeg button')];
    expect(kinds.filter((b) => b.style.display !== 'none').map((b) => b.dataset.v)).toEqual(['find', 'name', 'codeFind', 'codeName']);
    fireEvent.click(screen.getByRole('button', { name: 'Map → code' }));
    expect(bar.onKind).toHaveBeenCalledWith('name', true);
    bar.unmount();
    const peruTel = renderBar(peru, { set: 'tel', mode: 'practice' });
    const peruKinds = [...peruTel.container.querySelectorAll<HTMLElement>('#kindSeg button')];
    expect(peruKinds.filter((b) => b.style.display !== 'none').map((b) => b.dataset.v)).toEqual(['find', 'name']);
  });

  it('offers only the code question types in a codes-only country', () => {
    const { container, shown } = renderBar(kenya, { set: 'tel', mode: 'practice', kind: 'name' });
    const kinds = [...container.querySelectorAll<HTMLElement>('#kindSeg button')];
    expect(kinds.filter((b) => b.style.display !== 'none').map((b) => b.dataset.v)).toEqual(['codeFind', 'codeName']);
    expect(shown('telfL')).toBe(false);
  });

  it('shows the filters that apply', () => {
    const learnDep = renderBar(france, { set: 'dep', mode: 'learn' });
    expect(['scopeL', 'labL', 'sizeL', 'askL'].map(learnDep.shown)).toEqual([true, true, false, false]);
    learnDep.unmount();
    const practiceDep = renderBar(france, { set: 'dep', mode: 'practice' });
    expect(['scopeL', 'labL', 'sizeL', 'askL'].map(practiceDep.shown)).toEqual([true, false, true, true]);
    practiceDep.unmount();
    // Peru hides department codes: no "Ask by", no "Numbers" labels.
    const peruDep = renderBar(peru, { set: 'dep', mode: 'practice' });
    expect(peruDep.shown('askL')).toBe(false);
    peruDep.unmount();
    const tel = renderBar(france, { set: 'tel', mode: 'practice', kind: 'name' });
    expect(tel.shown('telfL')).toBe(true);
    expect(tel.shown('scopeL')).toBe(false);
  });

  it('reports mode, kind and filter changes', () => {
    const bar = renderBar(france, { set: 'dep', mode: 'practice' });
    fireEvent.click(screen.getByRole('button', { name: 'Learn' }));
    expect(bar.onMode).toHaveBeenCalledWith('learn');
    fireEvent.click(screen.getByRole('button', { name: 'Name it' }));
    expect(bar.onKind).toHaveBeenCalledWith('name', false);
    fireEvent.change(bar.container.querySelector('#size')!, { target: { value: '40' } });
    expect(bar.onFilter).toHaveBeenCalledWith('size', '40');
  });

});
