import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import { renderHtml } from './scripts/render-html.js';

export const htmlPages = [
  'index.html',
  ...readdirSync('pages', { recursive: true })
    .filter(path => path.endsWith('.html'))
    .map(path => `pages/${path}`),
];

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [{
    name: 'render-pages-in-dev',
    apply: 'serve',
    async transformIndexHtml(html, { server }) {
      const { renderPage } = await server.ssrLoadModule('/src/prerender.jsx');
      return renderHtml(html, renderPage);
    },
  }],
  build: {
    rollupOptions: {
      input: isSsrBuild ? 'src/prerender.jsx' : htmlPages,
    },
  },
}));
