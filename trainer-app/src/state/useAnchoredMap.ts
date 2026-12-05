import { useLayoutEffect, useRef, type RefObject } from 'react';

const narrow = () => typeof matchMedia === 'function' && matchMedia('(max-width: 880px)').matches;

/**
 * Keeps the map where it is on the page when the text above it changes (docs/specs/roads.md §3:
 * feedback never moves the map). On narrow screens the prompt sits above the map, so a feedback
 * line or a hint would push the map down between two taps; the page scrolls by the same amount
 * instead. `key` changes whenever that text may have changed.
 */
export function useAnchoredMap(boxRef: RefObject<HTMLElement | null>, key: readonly unknown[]): void {
  const top = useRef<number | null>(null);
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    // The map's position on the page, not on screen, so the reader's own scrolling does not count.
    const now = box.getBoundingClientRect().top + window.scrollY;
    const before = top.current;
    top.current = now;
    if (before === null || !narrow()) return;
    const prompt = document.querySelector('#prompt');
    if (!prompt || prompt.getBoundingClientRect().top > box.getBoundingClientRect().top) return;
    const delta = now - before;
    if (Math.abs(delta) < 1) return;
    window.scrollBy(0, delta);
    top.current = now;
  }, key); // eslint-disable-line react-hooks/exhaustive-deps
}
