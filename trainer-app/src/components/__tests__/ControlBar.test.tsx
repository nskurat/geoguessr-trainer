import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { france } from '../../data/france';
import { germany } from '../../data/germany';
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
    expect(bar.onKind).toHaveBeenCalledWith('name');
    fireEvent.change(bar.container.querySelector('#size')!, { target: { value: '40' } });
    expect(bar.onFilter).toHaveBeenCalledWith('size', '40');
  });

  it('offers the Roads set a picker grouped by class in Learn, and the class filter in Practice', () => {
    const learn = renderBar(germany, { set: 'road', mode: 'learn' });
    expect(['rdselL', 'rdclsL', 'scopeL', 'labL'].map(learn.shown)).toEqual([true, false, false, true]);
    const groups = [...learn.container.querySelectorAll('#rdsel optgroup')];
    expect(groups.map((g) => g.getAttribute('label'))).toEqual(['Autobahn · Trunk', 'Autobahn · Regional']);
    expect(learn.container.querySelectorAll('#rdsel option')).toHaveLength(germany.roads!.roads.length + 1);
    fireEvent.change(learn.container.querySelector('#rdsel')!, { target: { value: 'a7' } });
    expect(learn.onFilter).toHaveBeenCalledWith('road', 'a7');
    // Roads have shields or none: no department numbers or names to choose.
    const labels = [...learn.container.querySelectorAll<HTMLOptionElement>('#labs option')];
    expect(labels.filter((o) => !o.hidden).map((o) => o.value)).toEqual(['auto', 'off']);
    learn.unmount();
    const practice = renderBar(germany, { set: 'road', mode: 'practice' });
    expect(['rdselL', 'rdclsL', 'scopeL', 'labL'].map(practice.shown)).toEqual([false, true, true, false]);
    expect([...practice.container.querySelectorAll('#rdcls option')].map((o) => (o as HTMLOptionElement).value)).toEqual(['all', '1', '2']);
    fireEvent.change(practice.container.querySelector('#rdcls')!, { target: { value: '1' } });
    expect(practice.onFilter).toHaveBeenCalledWith('roadClass', '1');
  });

  it('has no road controls where the data has no roads', () => {
    expect(renderBar(france, { set: 'dep' }).container.querySelector('#rdsel, #rdcls')).toBeNull();
  });
});
