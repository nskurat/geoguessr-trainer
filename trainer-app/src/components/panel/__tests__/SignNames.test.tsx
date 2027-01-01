import { act, render, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bangladesh } from '../../../data/bangladesh';
import { setLanguage } from '../../../i18n';
import { indexCountry } from '../../../services/country/countryIndex';
import { buildGeometry } from '../../../services/trainer/geometry';
import { fakeBoxes, settingsOf } from '../../../services/trainer/__tests__/fixtures';
import { usePractice } from '../../../state/usePractice';
import { ControlBar } from '../../ControlBar';
import { PracticePrompt } from '../PracticePanel';
import type { PanelProps } from '../types';

const ix = indexCountry(bangladesh, 'en');
const geometry = buildGeometry(ix, fakeBoxes(ix));
const at = { x: 0, y: 0 };
const KUSHTIA = '30';
const MEHERPUR = '39';

function play(kind: 'find' | 'name') {
  const settings = settingsOf({ set: 'dep', mode: 'practice', kind, exact: true });
  const record = vi.fn();
  const hook = renderHook(() => usePractice({ ix, settings, geometry, progress: {}, record, rng: () => 0 }));
  act(() => hook.result.current.start([KUSHTIA]));
  const card = () => {
    const p = { ix, settings, round: hook.result.current.round, placed: geometry.placed, onChoose: vi.fn(), onNext: vi.fn() } as unknown as PanelProps;
    const view = render(<PracticePrompt {...p} />);
    const { innerHTML: html, textContent: text } = view.container;
    const signs = [...view.container.querySelectorAll('[lang=bn]')].map((e) => e.textContent);
    view.unmount();
    return { html, text, signs };
  };
  return { practice: () => hook.result.current, record, card };
}

describe('sign names in Practice', () => {
  beforeEach(() => {
    setLanguage('en');
    vi.useFakeTimers();
  });
  afterEach(() => vi.useRealTimers());

  it('Sign → map: only the sign before the answer, both scripts after it', () => {
    const { practice, record, card } = play('find');
    expect(card().signs).toEqual(['কুষ্টিয়া']);
    expect(card().html).not.toContain('Kushtia');
    act(() => practice().click(MEHERPUR, at));
    expect(card().text).toContain('That’s Meherpur · মেহেরপুর');
    expect(card().html).not.toContain('Kushtia');
    act(() => practice().click(KUSHTIA, at));
    expect(card().text).toContain('Kushtia');
    // Only a right first try counts as known, as in every other set.
    expect(record).toHaveBeenCalledWith('dep|w:30', true);
    // The pair stays long enough to read.
    act(() => void vi.advanceTimersByTime(1000));
    expect(practice().round!.last).toBe(KUSHTIA);
    expect(practice().round!.pending).not.toBeNull();
  });

  it('Sign → map: the third miss names the sign while the district blinks', () => {
    const { practice, card } = play('find');
    for (let i = 0; i < 3; i++) act(() => practice().click(MEHERPUR, at));
    expect(practice().round!.locked).toBe(true);
    expect(card().text).toContain('Kushtia');
  });

  it('Map → sign: four signs, a wrong one named at once, all named at the end', () => {
    const { practice, card } = play('name');
    const choices = practice().round!.choices!;
    const latin = choices.map((u) => ix.departmentByCode[u].name);
    expect(card().signs).toEqual(choices.map((u) => ix.departmentByCode[u].signName));
    for (const n of latin) expect(card().html).not.toContain(n);
    const wrong = choices.filter((u) => u !== KUSHTIA);
    act(() => practice().choose(wrong[0]));
    expect(card().text).toContain('Not ' + ix.departmentByCode[wrong[0]].name);
    expect(card().html).not.toContain('Kushtia');
    act(() => practice().choose(wrong[1]));
    for (const n of latin) expect(card().text).toContain(n);
  });

  it('offers the two question types and the label choice in the control bar', () => {
    const onKind = vi.fn();
    const { container, getByRole } = render(
      <ControlBar ix={ix} settings={settingsOf({ set: 'dep', mode: 'practice' })} onMode={vi.fn()} onKind={onKind} onFilter={vi.fn()} />,
    );
    getByRole('button', { name: 'Map → sign' }).click();
    expect(onKind).toHaveBeenCalledWith('name', true);
    expect([...container.querySelectorAll<HTMLOptionElement>('#labs option')].filter((o) => !o.hidden).map((o) => o.textContent)).toEqual(['Auto', 'Names', 'In Bengali', 'Off']);
  });
});
