import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { bangladesh } from '../../data/bangladesh';
import { france } from '../../data/france';
import { kenya } from '../../data/kenya';
import { setLanguage } from '../../i18n';
import { indexCountry } from '../../services/country/countryIndex';
import { DEFAULT_SETTINGS, type Settings } from '../../services/practice/settings';
import { LearnDetail } from '../panel/InfoCard';
import { LearnPrompt } from '../panel/LearnPanel';
import type { PanelProps } from '../panel/types';

const ix = indexCountry(france, 'en');

function props(patch: Partial<Settings>, selected: string | null = null): PanelProps {
  return {
    ix,
    settings: { ...DEFAULT_SETTINGS, ...patch },
    round: null,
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

describe('LearnPrompt', () => {
  beforeEach(() => setLanguage('en'));

  it('heads the set with its size and the area', () => {
    const { container } = render(<LearnPrompt {...props({ set: 'dep', scope: 'BRE' })} />);
    expect(container.querySelector('.target')!.textContent).toMatch(/Bretagne/);
    expect(container.querySelector('.target small')!.textContent).toMatch(/^4 /);
  });

  it('shows a region with its departments as chips', () => {
    const p = props({ set: 'reg' }, 'BRE');
    render(<LearnDetail {...p} />);
    expect(screen.getByRole('heading').textContent).toBe('Bretagne');
    fireEvent.click(screen.getByRole('button', { name: '29 Finistère' }));
    expect(p.onSelect).toHaveBeenCalledWith('29');
  });

  it('shows a department with its seat, region and cities', () => {
    const { container } = render(<LearnDetail {...props({ set: 'dep' }, '29')} />);
    const card = container.querySelector('.info')!.textContent!;
    expect(card).toContain('29 · Finistère');
    expect(card).toContain('Quimper');
    expect(card).toContain('Bretagne');
  });

  it('marks a name in another script with its language', () => {
    const p = { ...props({ set: 'dep' }, '30'), ix: indexCountry(bangladesh, 'en') };
    const { container } = render(<LearnDetail {...p} />);
    expect(container.querySelector('[lang="bn"]')!.textContent).toBe('কুষ্টিয়া'.normalize('NFC'));
  });

  it('lists the phone zones and starts practice, the department card going below the map', () => {
    const p = props({ set: 'tel' }, '29');
    const { container } = render(<LearnPrompt {...p} />);
    expect(container.querySelectorAll('.zleg > div')).toHaveLength(ix.phoneZones.length);
    expect(container.querySelector('h3')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Start practising' }));
    expect(p.onPractise).toHaveBeenCalled();
  });

  it('lists a codes-only set by code, and shows a code with its main and edge counties', () => {
    const ke = indexCountry(kenya, 'en');
    const p = { ...props({ set: 'tel' }, 'k:801'), ix: ke };
    const list = render(<LearnPrompt {...p} />);
    expect(list.container.querySelectorAll('.coderow button')).toHaveLength(57);
    expect(screen.getByRole('button', { name: '801' }).getAttribute('aria-pressed')).toBe('true');
    list.unmount();
    render(<LearnDetail {...p} />);
    expect(screen.getByRole('heading').textContent).toBe('801 · Mombasa');
    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Mombasa', 'Kilifi', 'Kwale']);
  });

  it('shows the successor line only when the copy has a label', () => {
    const withSuccessor = (label?: string) => {
      const c = structuredClone(france);
      c.successors = [{ key: 's-all', name: 'Lâm Đồng', capital: 'Đà Lạt', hue: 0, codes: c.departments.map((d) => d.code) }];
      if (label) c.copy.en.successorLabel = label;
      return indexCountry(c, 'en');
    };
    const card = (x: typeof ix) =>
      render(<LearnDetail {...{ ...props({ set: 'dep' }, '29'), ix: x }} />).container.querySelector('.info')!
        .textContent!;
    expect(card(withSuccessor('Since July 2025, part of'))).toContain('Since July 2025, part of Lâm Đồng');
    cleanup();
    expect(card(withSuccessor())).not.toContain('Lâm Đồng');
  });

  it('asks before resetting progress, and forgets the question on a redraw', () => {
    const p = props({ set: 'dep' });
    const { rerender } = render(<LearnPrompt {...p} />);
    fireEvent.click(screen.getByRole('button', { name: 'Reset progress' }));
    expect(p.onResetProgress).not.toHaveBeenCalled();
    rerender(<LearnPrompt {...p} redraw={{}} />);
    expect(screen.getByRole('button', { name: 'Reset progress' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Reset progress' }));
    fireEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(p.onResetProgress).toHaveBeenCalled();
  });
});
