import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { setLanguage } from '../../../i18n';
import { DEFAULT_SETTINGS, type Settings } from '../../../services/practice/settings';
import { fr } from '../../../services/trainer/__tests__/fixtures';
import { newPracticeRound } from '../../../services/trainer/round';
import type { Cue, MetaCategory } from '../../../types/geo';
import { ControlBar } from '../../ControlBar';
import { LearnDetail } from '../InfoCard';
import { LearnPrompt } from '../LearnPanel';
import { PracticePrompt, TileChoices, tilesBelowMap } from '../PracticePanel';
import type { PanelProps } from '../types';

const photo = { file: 'A.jpg', author: 'Ann', licence: 'CC BY 4.0', licenceUrl: 'https://example.org' };
const item = (id: string, category: MetaCategory, core: string[], also: string[] = [], over: Partial<Cue> = {}): Cue =>
  ({ id, category, name: 'Item ' + id, look: 'look ' + id, alt: 'alt ' + id, core, also, confidence: 'H', photos: [photo], ...over }) as Cue;

const cues = [
  item('b1', 'bollards', ['29']),
  item('b2', 'bollards', ['56'], ['29']),
  item('b3', 'bollards', ['22'], [], { photos: [{ ...photo, file: 'D.svg', diagram: true }] }),
  item('p1', 'poles', ['29'], [], { confidence: 'M' }),
  item('s1', 'signs', ['22']),
];
const ix = { ...fr, cues, meta: cues, cueById: Object.fromEntries(cues.map((c) => [c.id, c])) };
const name = (code: string) => ix.departmentByCode[code].name;

function props(patch: Partial<Settings>, selected: string | null = null, round: PanelProps['round'] = null): PanelProps {
  return {
    ix,
    settings: { ...DEFAULT_SETTINGS, set: 'meta', ...patch },
    round,
    selected,
    placed: new Set(ix.departments.map((d) => d.code)),
    stats: (items) => ({ solid: 0, due: 0, fresh: items.length, total: items.length }),
    redraw: {},
    touchOnly: false,
    onSelect: vi.fn(),
    onCategory: vi.fn(),
    onPractise: vi.fn(),
    onResetProgress: vi.fn(),
    onChoose: vi.fn(),
    onNext: vi.fn(),
    onRestart: vi.fn(),
    onPractiseMissed: vi.fn(),
    onNewRound: vi.fn(),
  };
}

beforeEach(() => setLanguage('en'));
afterEach(cleanup);

describe('Meta: Learn grid', () => {
  it('shows the first category tiles, captioned with their standard countries', () => {
    const { container } = render(<LearnPrompt {...props({ mode: 'learn' })} />);
    const tiles = [...container.querySelectorAll<HTMLElement>('#metaGrid .meta-tile')];
    expect(tiles.map((b) => b.dataset.u)).toEqual(['b1', 'b2', 'b3']);
    expect(tiles[0].querySelector('.meta-cap')!.textContent).toBe(name('29'));
    expect(container.querySelectorAll('#metaCat button')).toHaveLength(3);
  });

  it('follows the selected item and the chosen category; a tile selects, a category switch is reported', () => {
    const p = props({ mode: 'learn' }, 's1');
    const { container } = render(<LearnPrompt {...p} />);
    expect([...container.querySelectorAll<HTMLElement>('.meta-tile')].map((b) => b.dataset.u)).toEqual(['s1']);
    fireEvent.click(container.querySelector('.meta-tile')!);
    expect(p.onSelect).toHaveBeenCalledWith('s1');
    fireEvent.click(container.querySelector('#metaCat [data-v="poles"]')!);
    expect(p.onCategory).toHaveBeenCalledWith('poles');
  });

  it('settings.cat wins over the selection', () => {
    const { container } = render(<LearnPrompt {...props({ mode: 'learn', cat: 'poles' }, 'b1')} />);
    expect([...container.querySelectorAll<HTMLElement>('.meta-tile')].map((b) => b.dataset.u)).toEqual(['p1']);
  });
});

describe('Meta: the card and the country list', () => {
  it('lists standard and also countries, other-category thumbnails and the sign-design caption', () => {
    const p = props({ mode: 'learn' }, 'b2');
    const { container } = render(<LearnDetail {...p} />);
    expect(container.querySelector('.meta-card h3')!.textContent).toBe('Item b2');
    expect([...container.querySelectorAll('.chips button')].map((b) => b.textContent)).toEqual([name('56'), name('29')]);
    const others = [...container.querySelectorAll<HTMLElement>('.meta-other')];
    expect(others.map((b) => b.dataset.u)).toEqual(['b1', 'b3']);
    expect(others[0].querySelector('.meta-cap')!.textContent).toBe(name('29'));
    fireEvent.click(others[1]);
    expect(p.onSelect).toHaveBeenCalledWith('b3');
    cleanup();
    const d = render(<LearnDetail {...props({ mode: 'learn' }, 'b3')} />);
    expect(d.container.querySelector('.sign-design')!.textContent).toBe('Sign design');
  });

  it('shows Street View in the photo’s place when an item has none, and its description on the tiles', () => {
    const streetView = { pano: 'zt2BTeL6CrKgwZfZS-eLWQ', lat: 18.95, lon: 105.48, heading: 62, pitch: -8, fov: 35 };
    const bare = item('b4', 'bollards', ['35'], [], { confidence: 'M', photos: [], streetView });
    const all = [...cues, bare];
    const linked = { ...ix, cues: all, meta: all, cueById: { ...ix.cueById, b4: bare } };
    const card = render(<LearnDetail {...props({ mode: 'learn' }, 'b4')} ix={linked} />).container;
    expect(card.querySelector('.cue-media img, iframe')).toBeNull();
    expect(card.querySelector('.sv-only a')!.getAttribute('href')).toContain(streetView.pano);
    expect(card.textContent).toContain('there is no photo to ask with');
    fireEvent.click(card.querySelector('.sv-only button')!);
    expect(card.querySelector('iframe')).not.toBeNull();
    cleanup();
    const grid = render(<LearnPrompt {...props({ mode: 'learn' })} ix={linked} />).container;
    expect(grid.querySelector('#metaGrid [data-u="b4"] .ph-msg')!.textContent).toBe('alt b4');
  });

  it('puts Street View under an item’s photos', () => {
    const streetView = { pano: 'zt2BTeL6CrKgwZfZS-eLWQ', lat: 18.95, lon: 105.48, heading: 62, pitch: -8, fov: 35 };
    const linked = { ...ix, cueById: { ...ix.cueById, b1: { ...ix.cueById.b1, streetView } } };
    const card = render(<LearnDetail {...props({ mode: 'learn' }, 'b1')} ix={linked} />).container;
    expect(card.querySelector('.cue-media img')).not.toBeNull();
    expect(card.querySelector('.sv-line button')).not.toBeNull();
  });

  it('groups a country by category and says when little is listed', () => {
    const p = props({ mode: 'learn' }, '29');
    const { container } = render(<LearnDetail {...p} />);
    expect(container.querySelector('h3')!.textContent).toBe(name('29'));
    expect([...container.querySelectorAll('p.k')].map((k) => k.textContent)).toEqual(['Bollards', 'Utility poles']);
    expect([...container.querySelectorAll<HTMLElement>('.cue-tile')].map((b) => b.dataset.u)).toEqual(['b1', 'b2', 'p1']);
    expect(container.querySelector('.hint')).toBeNull();
    fireEvent.click(container.querySelector('.cue-tile')!);
    expect(p.onSelect).toHaveBeenCalledWith('b1');
    cleanup();
    const few = render(<LearnDetail {...props({ mode: 'learn' }, '56')} />);
    expect(few.container.querySelector('.hint')!.textContent).toBe('Little listed yet.');
    cleanup();
    const none = render(<LearnDetail {...props({ mode: 'learn' }, '35')} />);
    expect(none.container.textContent).toContain('Nothing listed here yet.');
  });
});

describe('Meta: control bar', () => {
  const bar = (patch: Partial<Settings>) =>
    render(
      <ControlBar ix={ix} settings={{ ...DEFAULT_SETTINGS, set: 'meta', ...patch }} onMode={vi.fn()} onKind={vi.fn()} onFilter={vi.fn()} />,
    );
  const shown = (c: HTMLElement) => (c.querySelector<HTMLElement>('#catL')!.style.display !== 'none');

  it('shows Category only in meta Practice, with the categories that exist', () => {
    const practice = bar({ mode: 'practice' });
    expect(shown(practice.container)).toBe(true);
    expect([...practice.container.querySelectorAll<HTMLOptionElement>('#cat option')].map((o) => o.value)).toEqual([
      'all',
      'bollards',
      'poles',
      'signs',
    ]);
    cleanup();
    expect(shown(bar({ mode: 'learn' }).container)).toBe(false);
    cleanup();
    expect(shown(bar({ mode: 'practice', set: 'dep' }).container)).toBe(false);
  });

  it('reports a category change as the cat filter', () => {
    const onFilter = vi.fn();
    const { container } = render(
      <ControlBar ix={ix} settings={{ ...DEFAULT_SETTINGS, set: 'meta', mode: 'practice' }} onMode={vi.fn()} onKind={vi.fn()} onFilter={onFilter} />,
    );
    fireEvent.change(container.querySelector('#cat')!, { target: { value: 'poles' } });
    expect(onFilter).toHaveBeenCalledWith('cat', 'poles');
  });
});

describe('Meta: practice prompt', () => {
  const round = (patch: Partial<NonNullable<PanelProps['round']>>) => ({
    ...newPracticeRound(1, ['b1'], () => 0),
    queue: [],
    ...patch,
  });

  it('shows the compare figure beside the photo after a wrong tap, not before or once answered', () => {
    const base = round({ current: 'b1', tapped: null });
    const none = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, null, base)} />);
    expect(none.container.querySelector('.meta-compare')).toBeNull();
    expect(none.container.querySelector('.target')!.textContent).toContain('Bollards');
    cleanup();
    const wrong = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, null, round({ current: 'b1', tapped: '56' }))} />);
    expect(wrong.container.querySelector('.meta-compare .meta-cap')!.textContent).toBe(`${name('56')} · Item b2`);
    expect(wrong.container.querySelector('.meta-pair .prompt-photo')).not.toBeNull();
    cleanup();
    const done = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, null, round({ current: 'b1', tapped: '56', waiting: true }))} />);
    expect(done.container.querySelector('.meta-compare')).toBeNull();
    cleanup();
    // The tapped country has nothing in this category: no figure.
    const empty = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, null, round({ current: 'b1', tapped: '35' }))} />);
    expect(empty.container.querySelector('.meta-compare')).toBeNull();
  });

  it('opens the compare photo full size, as the prompt photo', () => {
    const v = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, null, round({ current: 'b1', tapped: '56' }))} />);
    const enlarge = v.container.querySelector<HTMLButtonElement>('.meta-compare button[aria-label="Enlarge the photo"]');
    expect(enlarge).not.toBeNull();
    expect(v.container.querySelector('.meta-compare .photo-dialog')).toBeNull();
    fireEvent.click(enlarge!);
    expect(v.container.querySelector('.meta-compare .photo-dialog')).not.toBeNull();
  });

  it('names the prompt photo’s author only once answered (a name can tell the country)', () => {
    const credit = (waiting: boolean) => {
      const v = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, null, round({ current: 'b1', waiting }))} />);
      const text = v.container.querySelector('.prompt-photo .credit')!.textContent;
      cleanup();
      return text;
    };
    const before = credit(false);
    expect(before).not.toContain('Ann');
    expect(before).toContain('Photo: author shown after the answer');
    expect(before).toContain('CC BY 4.0');
    expect(credit(true)).toContain('Photo: Ann');
  });

  it('asks for a country in "name" and names it once answered', () => {
    const r = round({ current: 'b1', focus: '29', choices: ['b1', 'b2', 'b3'] });
    const q = render(<PracticePrompt {...props({ mode: 'practice', kind: 'name' }, null, r)} />);
    expect(q.container.querySelector('.target')!.textContent).toContain('The country ringed in blue');
    // The photos are not in the prompt: they get their own row under the map.
    expect(q.container.querySelectorAll('.tile')).toHaveLength(0);
    const p = props({ mode: 'practice', kind: 'name' }, null, r);
    expect(tilesBelowMap(p)).toBe(true);
    expect(tilesBelowMap({ ...p, settings: { ...p.settings, kind: 'find' } })).toBe(false);
    cleanup();
    const tiles = render(<TileChoices {...p} />);
    expect([...tiles.container.querySelectorAll<HTMLElement>('.tile')].map((e) => e.dataset.u)).toEqual(['b1', 'b2', 'b3']);
    cleanup();
    const a = render(<PracticePrompt {...props({ mode: 'practice', kind: 'name' }, null, { ...r, waiting: true })} />);
    expect(a.container.querySelector('.target')!.textContent).toContain(name('29'));
  });
});
