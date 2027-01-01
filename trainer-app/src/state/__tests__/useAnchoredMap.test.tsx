import { renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useAnchoredMap } from '../useAnchoredMap';

/** The map's top on the page; the prompt stands above it. */
let mapTop = 0;
const box = document.createElement('div');

beforeEach(() => {
  document.body.innerHTML = '<div id="prompt"></div>';
  box.getBoundingClientRect = () => ({ top: mapTop }) as DOMRect;
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  window.scrollBy = vi.fn() as unknown as typeof window.scrollBy;
});
afterEach(() => vi.unstubAllGlobals());

it('scrolls with feedback, not with the question card a new round brings', () => {
  mapTop = 400;
  const { rerender } = renderHook(({ text, round }) => useAnchoredMap({ current: box }, [text], round), {
    initialProps: { text: undefined as string | undefined, round: undefined as number | undefined },
  });
  mapTop = 550; // the question card appears
  rerender({ text: undefined, round: 1 });
  expect(window.scrollBy).not.toHaveBeenCalled();
  mapTop = 574; // one line of feedback
  rerender({ text: 'That’s Rajshahi', round: 1 });
  expect(window.scrollBy).toHaveBeenCalledTimes(1);
  expect(window.scrollBy).toHaveBeenCalledWith(0, 24);
});
