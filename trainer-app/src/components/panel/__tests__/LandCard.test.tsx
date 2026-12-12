import { act, cleanup, fireEvent, render, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLanguage } from '../../../i18n';
import { DEFAULT_SETTINGS, type Settings } from '../../../services/practice/settings';
import { buildGeometry } from '../../../services/trainer/geometry';
import { fakeBoxes, landIx } from '../../../services/trainer/__tests__/fixtures';
import { usePractice } from '../../../state/usePractice';
import { LearnDetail } from '../InfoCard';
import { LearnPrompt } from '../LearnPanel';
import { PracticePrompt } from '../PracticePanel';
import type { PanelProps } from '../types';

const ix = landIx;
const geometry = buildGeometry(ix, fakeBoxes(ix));
const origin = { x: 0, y: 0 };

function props(patch: Partial<Settings>, selected: string | null = null, round: PanelProps['round'] = null): PanelProps {
  return {
    ix,
    settings: { ...DEFAULT_SETTINGS, set: 'land', ...patch },
    round,
    selected,
    placed: new Set(ix.departments.map((d) => d.code)),
    stats: (items) => ({ solid: 0, due: 0, fresh: new Set(items).size, total: new Set(items).size }),
    redraw: {},
    touchOnly: false,
    onSelect: vi.fn(),
    onPractise: vi.fn(),
    onResetProgress: vi.fn(),
    onChoose: vi.fn(),
    onNext: vi.fn(),
    onRestart: vi.fn(),
    onPractiseMissed: vi.fn(),
    onNewRound: vi.fn(),
  };
}

describe('Learn: landscape zones', () => {
  beforeEach(() => setLanguage('en'));
  afterEach(cleanup);

  it('renders a legend of three chips with aria-pressed', () => {
    const p = props({}, 'g:b');
    const { container } = render(<LearnPrompt {...p} />);
    const chips = [...container.querySelectorAll<HTMLButtonElement>('.lzchip')];
    expect(chips.map((c) => c.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false']);
    fireEvent.click(chips[2]);
    expect(p.onSelect).toHaveBeenCalledWith('g:c');
  });

  it('asks to pick a zone when none is selected, and shows no card below the map', () => {
    const { container } = render(<LearnPrompt {...props({})} />);
    expect(container.textContent).toContain('Tap a zone on the map or in the legend.');
    expect(render(<LearnDetail {...props({})} />).container.innerHTML).toBe('');
  });

  it('shows the cues, exceptions, photos and sources of the selected zone', () => {
    const { container } = render(<LearnDetail {...props({}, 'g:a')} />);
    const card = container.querySelector('.info')!.textContent!;
    expect(card).toContain('Zone a');
    expect(card).toContain('cues a');
    expect(card).toContain('exc a');
    expect(card).toContain('Ann');
    expect(container.querySelectorAll('.info a[href^="https://example.org/"]').length).toBe(2);
    const imgs = [...container.querySelectorAll('.info img')];
    expect(imgs).toHaveLength(2);
    expect(imgs.map((i) => i.getAttribute('alt'))).toEqual(['alt a', 'alt a']);
  });

  it('credits each photo with a link to its licence', () => {
    const { container } = render(<LearnDetail {...props({}, 'g:a')} />);
    const licence = [...container.querySelectorAll<HTMLAnchorElement>('.info a')].filter(
      (a) => a.getAttribute('href') === 'https://creativecommons.org/licenses/by-sa/4.0',
    );
    expect(licence).toHaveLength(2);
    expect(licence[0].textContent).toContain('CC BY-SA 4.0');
  });
});

function play(patch: Partial<Settings>, items: string[]) {
  const settings = { ...DEFAULT_SETTINGS, set: 'land' as const, mode: 'practice' as const, ...patch };
  const hook = renderHook(() =>
    usePractice({ ix, settings, geometry, progress: {}, record: () => {}, rng: () => 0 }),
  );
  act(() => hook.result.current.start(items));
  return { practice: () => hook.result.current, round: () => hook.result.current.round! };
}

describe('Practice: landscape zones', () => {
  beforeEach(() => {
    setLanguage('en');
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('a neutral tap counts no try and says so', () => {
    const { practice, round } = play({ kind: 'find' }, ['g:a#0']);
    act(() => practice().click(null, origin, true));
    expect(round().tries).toBe(0);
    expect(round().feedback).toEqual({ text: 'Tap well inside a zone, away from its border.', tone: 'mid' });
    expect(round().first).toEqual({});
  });

  it('a wrong tap then a right one is outcome 1', () => {
    const { practice, round } = play({ kind: 'find' }, ['g:a#0']);
    act(() => practice().click('g:b', origin));
    expect(round().tries).toBe(1);
    expect(practice().flash).toBe('g:b');
    expect(round().feedback!.text).toBe('That’s Zone b.');
    act(() => practice().click('g:a', origin));
    expect(round().waiting).toBe(true);
    expect(round().outcome).toBe(1);
    expect(round().first['g:a#0']).toBe(1);
  });

  it('three wrong taps reveal the zone as missed', () => {
    const { practice, round } = play({ kind: 'find' }, ['g:a#0']);
    for (let i = 0; i < 3; i++) act(() => practice().click('g:c', origin));
    act(() => void vi.advanceTimersByTime(700));
    expect(round().waiting).toBe(true);
    expect(round().outcome).toBe(3);
  });

  it('name: a right answer shows the place and why', () => {
    const { practice, round } = play({ kind: 'name' }, ['x:e1']);
    expect(round().choices).toEqual(['g:a', 'g:b', 'g:c']);
    act(() => practice().choose('g:a'));
    expect(round().feedback!.text).toBe('Correct! Place e1: why e1');
  });

  it('prompts: find names the zone, name shows the blue dot', () => {
    let h = play({ kind: 'find' }, ['g:b#1']);
    const { container, rerender } = render(<PracticePrompt {...props({ kind: 'find', mode: 'practice' }, null, h.round())} />);
    expect(container.querySelector('.k')!.textContent).toBe('Tap the landscape zone');
    expect(container.querySelector('.target')!.textContent).toContain('Zone b');
    h = play({ kind: 'name' }, ['x:e2']);
    rerender(<PracticePrompt {...props({ kind: 'name', mode: 'practice' }, null, h.round())} />);
    expect(container.querySelector('.target')!.textContent).toContain('The blue dot');
    expect(container.querySelectorAll('.choices button').length).toBe(3);
  });
});
