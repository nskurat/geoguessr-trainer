import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Component tests (`*.test.tsx`) run in jsdom; unmount whatever a test rendered.
afterEach(() => cleanup());

// jsdom has no SVG layout: every shape measures as a 10×10 box at the origin and the map is
// drawn at scale 1, which is enough to build the map and render its layers.
if (typeof SVGElement !== 'undefined') {
  const proto = SVGElement.prototype as unknown as {
    getBBox?: () => DOMRect;
    getScreenCTM?: () => DOMMatrix | null;
  };
  proto.getBBox ??= () => ({ x: 0, y: 0, width: 10, height: 10 }) as DOMRect;
  proto.getScreenCTM ??= () => null;
}
