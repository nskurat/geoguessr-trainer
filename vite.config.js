import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// `dev` and `preview` both resolve command: 'serve' (only `isPreview` tells
// them apart), so the real sub-path applies to `build` and `preview`, where
// the app is actually served from it, while plain `dev` stays at `/`.
export default defineConfig(({ command, isPreview }) => {
  const usesRealBase = command === 'build' || isPreview;
  const basePath = usesRealBase ? process.env.VITE_BASE_PATH || '/geoguessr-trainer/' : '/';

  return {
    root: 'trainer-app',
    base: basePath,
    plugins: [react()],
    build: {
      outDir: '../dist',
      emptyOutDir: true,
    },
    test: {
      globals: true,
      // Pure logic runs in node; components (`*.test.tsx`) in jsdom with Testing Library.
      projects: [
        {
          extends: true,
          test: { name: 'unit', environment: 'node', include: ['src/**/*.test.ts'] },
        },
        {
          extends: true,
          test: {
            name: 'components',
            environment: 'jsdom',
            include: ['src/**/*.test.tsx'],
            setupFiles: ['src/test/setup.ts'],
          },
        },
      ],
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/**/__tests__/**', 'src/**/*.d.ts', 'src/data/**', 'src/test/**', 'src/main.tsx'],
        reporter: ['text-summary', 'text'],
      },
    },
  };
});
