import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { brazil } from '../../data/brazil';
import { indonesia } from '../../data/indonesia';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../services/practice/settings';
import { newPracticeRound } from '../../services/trainer/round';
import { CuePhoto, PhotoCredit } from '../panel/Cues';
import { LearnDetail } from '../panel/InfoCard';
import { LearnPrompt } from '../panel/LearnPanel';
import { PracticePrompt } from '../panel/PracticePanel';
import type { PanelProps } from '../panel/types';

const ix = indexCountry(indonesia, 'en');
const photo = ix.cueById['toraja-tongkonan'].photos[0];

function props(patch: Partial<Settings>, extra: Partial<PanelProps> = {}): PanelProps {
  return {
    ix,
    settings: { ...DEFAULT_SETTINGS, set: 'vis', ...patch },
    round: null,
    selected: null,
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
    ...extra,
  };
}

describe('visual cues in the panel', () => {
  beforeEach(() => setLanguage('en'));
  afterEach(cleanup);

  it('credits a photo, linking the Commons page only when allowed', () => {
    const shown = render(<PhotoCredit photo={photo} linkFile />);
    expect(shown.container.textContent).toBe(`Photo: ${photo.author} · ${photo.licence} · Wikimedia Commons`);
    expect([...shown.container.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual([
      photo.licenceUrl,
      expect.stringContaining('commons.wikimedia.org/wiki/File:'),
    ]);
    cleanup();
    const hidden = render(<PhotoCredit photo={photo} linkFile={false} />);
    expect(hidden.container.querySelectorAll('a')).toHaveLength(1);
  });

  it('loads a photo without a referrer and offers Retry when it fails', () => {
    const { container } = render(<CuePhoto photo={photo} alt="Raised houses" size="card" />);
    const img = container.querySelector('img')!;
    expect(img.getAttribute('referrerpolicy')).toBe('no-referrer');
    expect(img.getAttribute('src')).toMatch(/Special:FilePath\/.+\?width=500$/);
    expect(container.textContent).toContain('Raised houses');
    fireEvent.error(img);
    expect(container.textContent).toContain('Photo didn’t load.');
    fireEvent.click(container.querySelector('.ph-retry')!);
    expect(container.querySelector('img')!.getAttribute('src')).toMatch(/&retry=1$/);
  });

  it('offers the 500 px file to phones and high-density screens in the gallery', () => {
    const { container } = render(<CuePhoto photo={photo} alt="Raised houses" size="mid" />);
    const img = container.querySelector('img')!;
    expect(img.getAttribute('srcset')).toMatch(/\?width=330 330w, .+\?width=500 500w$/);
    expect(img.getAttribute('sizes')).toBe('(max-width: 880px) 92vw, 200px');
  });

  it('lists the cues by category in Learn and shows the selected cue’s card below the map', () => {
    const { container } = render(<LearnPrompt {...props({}, { selected: 'toraja-tongkonan' })} />);
    expect([...container.querySelectorAll('.cue-list .k')].map((k) => k.textContent)).toEqual([
      'Landscape and forest',
      'Plants and crops',
      'House styles',
      'Roofs',
    ]);
    expect(container.querySelector('[aria-pressed="true"]')!.textContent).toBe('Toraja tongkonan');
    expect(container.querySelector('.cue-card')).toBeNull();
    const detail = render(<LearnDetail {...props({}, { selected: 'toraja-tongkonan' })} />).container;
    expect(detail.querySelector('.cue-card h3')!.textContent).toBe('Toraja tongkonan');
    expect(detail.querySelector('.cue-card .cue-media img')).not.toBeNull();
  });

  it('shows Street View on the Learn card only when asked, in the photo’s place when there is none', () => {
    const br = indexCountry(brazil, 'en');
    const { container } = render(<LearnDetail {...props({}, { ix: br, selected: 'ce-crossbars' })} />);
    const link = container.querySelector('.sv-only a')!;
    expect(link.getAttribute('href')).toMatch(/^https:\/\/www\.google\.com\/maps\/@\?api=1&map_action=pano&pano=/);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    expect(container.querySelector('img')).toBeNull();
    expect(container.textContent).toContain('there is no photo to ask with');
    // Nothing from Google before the click; then the panorama, focused, with the link still beside it.
    expect(container.querySelector('iframe')).toBeNull();
    fireEvent.click(container.querySelector('.sv-only button')!);
    const frame = container.querySelector('iframe')!;
    expect(frame.getAttribute('src')).toMatch(/^https:\/\/www\.google\.com\/maps\/embed\?pb=/);
    expect(document.activeElement).toBe(frame);
    expect(container.querySelector('.sv-open a')).not.toBeNull();
    cleanup();
    const here = render(<LearnDetail {...props({}, { ix: br, selected: 'GO' })} />).container;
    expect(here.querySelector('[data-u="go-pole-numbers"] .ph-msg')!.textContent).toBe(br.cueById['go-pole-numbers'].alt);
  });

  it('closes the panorama when another cue is picked', () => {
    const br = indexCountry(brazil, 'en');
    const view = render(<LearnDetail {...props({}, { ix: br, selected: 'ce-crossbars' })} />);
    fireEvent.click(view.container.querySelector('.sv-only button')!);
    view.rerender(<LearnDetail {...props({}, { ix: br, selected: 'brick-roads' })} />);
    expect(view.container.querySelector('iframe')).toBeNull();
  });

  it('puts Street View under the photos, and never in Practice', () => {
    const spot = brazil.cues!.find((c) => c.streetView)!.streetView!;
    const cue = { ...ix.cueById['toraja-tongkonan'], streetView: spot };
    const linked = { ...ix, cueById: { ...ix.cueById, [cue.id]: cue } };
    const learn = render(<LearnDetail {...props({}, { ix: linked, selected: cue.id })} />).container;
    expect(learn.querySelector('.cue-media img')).not.toBeNull();
    expect(learn.querySelector('.sv-line button')).not.toBeNull();
    expect(learn.querySelector('.sv-line a')).not.toBeNull();
    cleanup();
    for (const waiting of [false, true]) {
      const round = { ...newPracticeRound(1, [cue.id], () => 0), current: cue.id, queue: [], waiting };
      const { container } = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, { ix: linked, round })} />);
      expect(container.querySelector('.sv-link, .sv-line, iframe')).toBeNull();
      cleanup();
    }
  });

  it('hides the cue’s name and the file link until a “Photo → map” question is answered', () => {
    const round = { ...newPracticeRound(1, ['toraja-tongkonan'], () => 0), current: 'toraja-tongkonan', queue: [] };
    const asked = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, { round })} />);
    expect(asked.container.querySelector('.target')!.textContent).toMatch(/^House styles/);
    expect(asked.container.querySelectorAll('.prompt-photo a')).toHaveLength(1);
    cleanup();
    const done = render(<PracticePrompt {...props({ mode: 'practice', kind: 'find' }, { round: { ...round, waiting: true } })} />);
    expect(done.container.querySelector('.target')!.textContent).toMatch(/^Toraja tongkonan/);
    expect(done.container.querySelectorAll('.prompt-photo a')).toHaveLength(2);
  });
});
