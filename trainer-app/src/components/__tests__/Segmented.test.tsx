import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Segmented } from '../Segmented';

describe('Segmented', () => {
  const options = [
    { value: 'learn' as const, label: 'Learn' },
    { value: 'practice' as const, label: 'Practice' },
    { value: 'quiz' as const, label: 'Quiz', hidden: true },
  ];

  it('marks the chosen option as pressed', () => {
    render(<Segmented id="modeSeg" label="Mode" options={options} value="practice" onChange={() => {}} />);
    expect(screen.getByRole('button', { name: 'Practice' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Learn' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByRole('group', { name: 'Mode' }).id).toBe('modeSeg');
  });

  it('reports the clicked option', () => {
    const onChange = vi.fn();
    render(<Segmented id="modeSeg" label="Mode" options={options} value="practice" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Learn' }));
    expect(onChange).toHaveBeenCalledWith('learn');
  });

  it('keeps hidden options in the DOM but not displayed', () => {
    render(<Segmented id="modeSeg" label="Mode" options={options} value="learn" onChange={() => {}} />);
    const quiz = screen.getByText('Quiz');
    expect(quiz.style.display).toBe('none');
  });
});
