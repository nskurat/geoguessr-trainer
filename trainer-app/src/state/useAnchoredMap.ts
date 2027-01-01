import { useLayoutEffect, useRef, type RefObject } from 'react';

const narrow = () => typeof matchMedia === 'function' && matchMedia('(max-width: 880px)').matches;

/**
 * Keeps the map where it is on the page when the text above it changes (feedback never moves
 * the map). On narrow screens the prompt sits above the map, so a feedback line would push the map down between two taps; the page scrolls by the same amount
 * instead. `key` changes whenever that text may have changed. A new `round` is measured afresh: the question card that
 * appears with it is not a change to scroll away (the first tap would push the question off the screen).
 */
export function useAnchoredMap(boxRef: RefObject<HTMLElement | null>, key: readonly unknown[], round: unknown): void {
  const top = useRef<number | null>(null);
  const measured = useRef<unknown>(undefined);
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    // The map's position on the page, not on screen, so the reader's own scrolling does not count.
    const now = box.getBoundingClientRect().top + window.scrollY;
    const before = top.current;
    top.current = now;
    const fresh = measured.current !== round;
    measured.current = round;
    if (before === null || fresh || !narrow()) return;
    const prompt = document.querySelector('#prompt');
    if (!prompt || prompt.getBoundingClientRect().top > box.getBoundingClientRect().top) return;
    const delta = now - before;
    if (Math.abs(delta) < 1) return;
    window.scrollBy(0, delta);
    top.current = now;
  }, [...key, round]); // eslint-disable-line react-hooks/exhaustive-deps
}
