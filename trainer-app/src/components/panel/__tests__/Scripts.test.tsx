import { act, cleanup, fireEvent, render, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { india } from '../../../data/india';
import { setLanguage } from '../../../i18n';
import { indexCountry, scriptView } from '../../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../../services/practice/settings';
import { buildGeometry } from '../../../services/trainer/geometry';
import { fakeBoxes } from '../../../services/trainer/__tests__/fixtures';
import { pool } from '../../../services/trainer/items';
import { usePractice } from '../../../state/usePractice';
import { LearnDetail } from '../InfoCard';
import { LearnPrompt } from '../LearnPanel';
import { PracticePrompt } from '../PracticePanel';
import { SignBox } from '../Signs';
import type { PanelProps } from '../types';

const ix = scriptView(indexCountry(india, 'en'));
const geometry = buildGeometry(ix, fakeBoxes(ix));
const placed = new Set(ix.departments.map((d) => d.code));
const origin = { x: 0, y: 0 };

function props(patch: Partial<Settings>, selected: string | null = null, round: PanelProps['round'] = null): PanelProps {
  return {
    ix,
    settings: { ...DEFAULT_SETTINGS, set: 'scr', ...patch },
    round,
    selected,
    placed,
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

function play(patch: Partial<Settings>, items: string[]) {
  const settings = { ...DEFAULT_SETTINGS, set: 'scr' as const, mode: 'practice' as const, ...patch };
  const hook = renderHook(() => usePractice({ ix, settings, geometry, progress: {}, record: () => {}, rng: () => 0 }));
  act(() => hook.result.current.start(items));
  return { practice: () => hook.result.current, round: () => hook.result.current.round! };
}

describe('Scripts: the index view', () => {
  it('serves the scripts as cues, with sign lines and no photos', () => {
    expect(ix.cues.map((c) => c.id)).toContain('gurmukhi');
    expect(ix.cueById.gurmukhi.samples!.length).toBeGreaterThanOrEqual(2);
    expect(ix.cues.every((c) => c.photos.length === 0)).toBe(true);
    expect(scriptView(indexCountry(india, 'en')).cues).toHaveLength(15);
  });

  it('translates names, looks and meanings, never the lines', () => {
    const be = scriptView(indexCountry(india, 'be')).cueById.gurmukhi;
    expect(be.name).toBe('Гурмукхі');
    expect(be.samples![0].meaning).toBe('Дзяржаўная школа');
    expect(be.samples![0].text).toBe(ix.cueById.gurmukhi.samples![0].text);
  });

  it('drills the ten H scripts in both kinds and learns all fourteen', () => {
    expect(pool(ix, { ...DEFAULT_SETTINGS, set: 'scr', mode: 'learn' }, placed)).toHaveLength(15);
    for (const kind of ['find', 'name'] as const) {
      const items = pool(ix, { ...DEFAULT_SETTINGS, set: 'scr', mode: 'practice', kind }, placed);
      expect(items).toHaveLength(10);
      expect(items).not.toContain('urdu');
    }
  });
});

describe('SignBox', () => {
  beforeEach(() => setLanguage('en'));
  afterEach(cleanup);

  it('tags the line with its language and direction, and steps through the samples', () => {
    const samples = ix.cueById.urdu.samples!;
    const { container } = render(<SignBox samples={samples} reveal stepper />);
    const line = () => container.querySelector('.sign-line')!;
    expect(line().getAttribute('lang')).toBe('ur');
    expect(line().getAttribute('dir')).toBe('rtl');
    expect(line().textContent).toBe(samples[0].text);
    expect(container.textContent).toContain(samples[0].meaning);
    expect(container.textContent).toContain('Sample 1 of 3');
    fireEvent.click(container.querySelector('[aria-label="Next sample"]')!);
    expect(line().textContent).toBe(samples[1].text);
    fireEvent.keyDown(container.querySelector('.sign')!, { key: 'ArrowLeft' });
    fireEvent.keyDown(container.querySelector('.sign')!, { key: 'ArrowLeft' });
    expect(line().textContent).toBe(samples[2].text);
  });

  it('hides the transliteration and meaning until answered, and has no stepper in a question', () => {
    const samples = ix.cueById.tamil.samples!;
    const { container } = render(<SignBox samples={samples} start={4} reveal={false} stepper={false} />);
    expect(container.querySelector('.sign-line')!.textContent).toBe(samples[1].text);
    expect(container.querySelector('.sign-translit')).toBeNull();
    expect(container.querySelector('.sign-step')).toBeNull();
  });
});

describe('Scripts: Learn', () => {
  beforeEach(() => setLanguage('en'));
  afterEach(cleanup);

  it('groups the chips by family and shows the selected script’s sign box', () => {
    const p = props({}, 'gujarati');
    const list = render(<LearnPrompt {...p} />).container;
    expect(list.textContent).toContain('North, no headline bar');
    fireEvent.click(list.querySelector('[data-u="odia"]')!);
    expect(p.onSelect).toHaveBeenCalledWith('odia');
    const card = render(<LearnDetail {...p} />).container;
    expect(card.querySelector('.sign-line')!.getAttribute('lang')).toBe('gu');
    expect(card.textContent).toContain('Gujarati');
    expect(card.querySelector('img')).toBeNull();
  });
});

describe('Scripts: Practice', () => {
  beforeEach(() => {
    setLanguage('en');
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it('find: shows a line without its name, and an also state is neutral', () => {
    const { practice, round } = play({ kind: 'find' }, ['gurmukhi']);
    const { container } = render(<PracticePrompt {...props({ kind: 'find', mode: 'practice' }, null, round())} />);
    expect(container.querySelector('.sign-line')!.getAttribute('lang')).toBe('pa');
    expect(container.textContent).not.toContain('Gurmukhi');
    expect(container.querySelector('.sign-translit')).toBeNull();
    act(() => practice().click('HR', origin));
    expect(round().tries).toBe(0);
    expect(round().feedback).toEqual({ text: 'Written in Haryana too, but more typical elsewhere. Try again.', tone: 'hint' });
    act(() => practice().click('KL', origin));
    expect(round().feedback!.text).toBe('Not there. Kerala writes Malayalam.');
    act(() => practice().click('PB', origin));
    expect(round().waiting).toBe(true);
    expect(round().outcome).toBe(1);
  });

  it('name: four sign tiles, none of them written in the ringed state', () => {
    const { practice, round } = play({ kind: 'name' }, ['tamil']);
    expect(round().focus).toBe('TN');
    const choices = round().choices!;
    expect(choices).toHaveLength(4);
    expect(choices).toContain('tamil');
    for (const u of choices.filter((c) => c !== 'tamil')) expect([...ix.cueById[u].core, ...ix.cueById[u].also]).not.toContain('TN');
    const { container } = render(<PracticePrompt {...props({ kind: 'name', mode: 'practice' }, null, round())} />);
    const tiles = [...container.querySelectorAll('.sign-tile')];
    expect(tiles.map((t) => t.getAttribute('aria-label'))).toEqual(['Sign 1', 'Sign 2', 'Sign 3', 'Sign 4']);
    expect(container.querySelector('img')).toBeNull();
    act(() => practice().choose('tamil'));
    expect(round().waiting).toBe(true);
    expect(round().outcome).toBe(0);
  });

  it('name: distractors come only from drilled scripts, never Marathi beside Hindi', () => {
    for (let seed = 0; seed < 20; seed++) {
      const settings = { ...DEFAULT_SETTINGS, set: 'scr' as const, mode: 'practice' as const, kind: 'name' as const };
      let n = seed;
      const rng = () => ((n = (n * 9301 + 49297) % 233280) / 233280);
      const hook = renderHook(() => usePractice({ ix, settings, geometry, progress: {}, record: () => {}, rng }));
      act(() => hook.result.current.start(['hindi']));
      const choices = hook.result.current.round!.choices!;
      expect(choices).not.toContain('marathi');
      expect(choices).not.toContain('urdu');
    }
  });
});
