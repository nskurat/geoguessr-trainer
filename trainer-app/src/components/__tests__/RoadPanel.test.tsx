import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { germany } from '../../data/germany';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../services/practice/settings';
import { newPracticeRound, type PracticeRound } from '../../services/trainer/round';
import { LearnPrompt } from '../panel/LearnPanel';
import { PracticePrompt } from '../panel/PracticePanel';
import { RoadCard } from '../panel/RoadCard';
import type { PanelProps } from '../panel/types';

const ix = indexCountry(germany, 'en');
const text = (el: Element | null) => el!.textContent!;

function props(patch: Partial<Settings>, round: PracticeRound | null = null, selected: string | null = null): PanelProps {
  return {
    ix,
    settings: { ...DEFAULT_SETTINGS, set: 'road', ...patch },
    round,
    selected,
    placed: new Set(),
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

function question(patch: Partial<PracticeRound> = {}): PracticeRound {
  return { ...newPracticeRound(1, ['a7', 'a5'], () => 0.5), current: 'a7', queue: ['a5'], ...patch };
}

describe('RoadCard', () => {
  beforeEach(() => setLanguage('en'));

  it('says how to explore until a road is chosen, and where the regional roads are', () => {
    const { container } = render(<LearnPrompt {...props({ mode: 'learn' })} />);
    expect(text(container.querySelector('.info'))).toMatch(/Tap a road on the map/);
    expect(text(container.querySelector('.info'))).toMatch(/Zoom in/);
  });

  it('shows a road in the numbering: shield, network, rule, neighbours, ends, towns, regions, other numbers', () => {
    const p = props({ mode: 'learn' }, null, 'a7');
    const { container } = render(<LearnPrompt {...p} />);
    const badge = container.querySelector('.rhead .sh-badge')!;
    expect(badge.textContent).toBe('A 7');
    expect(badge.classList.contains('blue')).toBe(true);
    const card = text(container.querySelector('.info'));
    expect(card).toContain(ix.roadNetworkById.A.label);
    expect(card).toContain(ix.roadNetworkById.A.sign);
    expect(card).toContain(ix.roadNetworkById.A.rules[0].text);
    expect(card).toMatch(/Between the A 5 and the A 9/);
    expect(card).toContain('Flensburg → Füssen');
    expect(card).toMatch(/962 km/);
    expect([...container.querySelectorAll('.chips span')].map(text)).toEqual(
      ix.roadById.a7.towns.map((id) => ix.roadTownById[id].name),
    );
    expect(card).toMatch(/Also numbered:\s*E 45: Flensburg – Würzburg/);
    fireEvent.click(screen.getByRole('button', { name: 'A 5' }));
    expect(p.onSelect).toHaveBeenCalledWith('a5');
  });

  it('shows every applicable rule in the road data order', () => {
    for (const id of ['a14', 'a10']) {
      const road = ix.roadById[id];
      const expected = road.rules.map((ruleId) => ix.roadNetworkById[road.network].rules.find((rule) => rule.id === ruleId)!.text);
      const { container, unmount } = render(<RoadCard ix={ix} road={road} onSelect={() => {}} />);
      const card = text(container);
      expect(expected.every((rule) => card.includes(rule))).toBe(true);
      expect(card.indexOf(expected[0])).toBeLessThan(card.indexOf(expected[1]));
      unmount();
    }
  });

  it('puts the former numbers last, after the other numbers', () => {
    const road = { ...ix.roadById.a7, altRefs: [{ ref: 'A 99', network: 'A', kind: 'former' as const }, ...ix.roadById.a7.altRefs!] };
    const { container } = render(<RoadCard ix={ix} road={road} onSelect={() => {}} />);
    const paragraphs = [...container.querySelectorAll('p')].map(text);
    expect(paragraphs[paragraphs.length - 1]).toBe('Formerly: A 99');
    expect(paragraphs.findIndex((s) => /^A 44/.test(s))).toBe(paragraphs.length - 2);
  });
});

describe('PracticePrompt: Roads', () => {
  beforeEach(() => setLanguage('en'));

  it('asks to find a road by its shield, and has the nudges and the hint spoken in words', () => {
    const asked = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, question())} />);
    expect(text(asked.container.querySelector('.target .sh-badge'))).toBe('A 7');
    expect(text(asked.container.querySelector('.k'))).toMatch(/Find the/);
    asked.unmount();

    const none = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, question({ nudge: 'none' }))} />);
    expect(text(none.container.querySelector('.target'))).toMatch(/Tap on a road/);
    none.unmount();

    const missed = question({
      tries: 2,
      hint: 'Odd numbers run north–south.',
      feedback: { text: 'That’s the A 3.', tone: 'no' },
    });
    const { container } = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, missed)} />);
    expect(text(container.querySelector('.fb'))).toBe('That’s the A 3.');
    expect(container.querySelector('.fb')!.classList.contains('road')).toBe(true);
    expect(text(container.querySelector('.rhint'))).toBe('Hint: Odd numbers run north–south.');
  });

  it('asks first where the road runs, then for one of the blank shields', () => {
    const near = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, question())} />);
    expect(text(near.container.querySelector('.target'))).toMatch(/Tap roughly where it runs/);
    near.unmount();
    const road = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, question({ findStep: 'road' }))} />);
    expect(text(road.container.querySelector('.target'))).toMatch(/one of the blank shields/);
  });

  it('shows the answer to a revealed road and what to do next', () => {
    const revealed = question({ tries: 3, locked: true, hint: 'x.' });
    const { container } = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, revealed)} />);
    expect(container.querySelector('#nextBtn')).not.toBeNull();
    const open = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, question({ tries: 1 }))} />);
    expect(open.container.querySelector('#nextBtn')).toBeNull();
  });

  it('offers the roads of a name question as numbered choices and says what the road is after an answer', () => {
    const choices = ['a9', 'a7', 'a3', 'a5'];
    const p = props({ mode: 'practice', kind: 'name' }, question({ choices }));
    const { container, rerender } = render(<PracticePrompt {...p} />);
    expect(text(container.querySelector('.k'))).toMatch(/Which road/);
    expect([...container.querySelectorAll('.choices button')].map(text).map((s) => s.replace(/^\d/, ''))).toEqual(
      ['A 9', 'A 7', 'A 3', 'A 5'],
    );
    expect(text(container.querySelector('.target'))).toMatch(/The highlighted road/);
    expect(text(container.querySelector('.target .sr'))).toBe('The highlighted road runs between Flensburg – Füssen.');
    fireEvent.click(screen.getByRole('button', { name: /A 7/ }));
    expect(p.onChoose).toHaveBeenCalledWith('a7');
    rerender(<PracticePrompt {...{ ...p, round: question({ choices, waiting: true, tries: 1 }) }} />);
    expect(text(container.querySelector('.target'))).toMatch(/A 7.*Flensburg – Füssen/);
  });

  it('gives the median search time in the round summary, and nothing for a round without one', () => {
    const done = (times: number[]) =>
      render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, question({ current: null, last: 'a7', queue: [], times }))} />);
    const timed = done([2000, 4000, 9000]);
    expect(text(timed.container)).toMatch(/Median time to find: 4 s/);
    timed.unmount();
    expect(text(done([]).container)).not.toMatch(/Median/);
  });
});
