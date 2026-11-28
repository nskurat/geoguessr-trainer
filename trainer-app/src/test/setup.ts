import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Component tests (`*.test.tsx`) run in jsdom; unmount whatever a test rendered.
afterEach(() => cleanup());
