/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { contentSecurityPolicy } from './src/security/csp';

/** Adds the Content Security Policy and referrer policy to the built index.html (not `vite dev`). */
const securityMetaTags: Plugin = {
  name: 'snap-notes-security-meta',
  apply: 'build',
  transformIndexHtml() {
    return [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: contentSecurityPolicy },
        injectTo: 'head-prepend',
      },
      { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head' },
    ];
  },
};

export default defineConfig({
  // GitHub Pages serves this repository at https://abbas-4.github.io/Snap-Notes/
  base: '/Snap-Notes/',
  plugins: [react(), tailwindcss(), securityMetaTags],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['**/*.test.{ts,tsx}', 'src/test/**', 'src/main.tsx'],
    },
  },
});
