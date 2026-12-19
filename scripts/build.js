import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { renderHtml } from './render-html.js';
import { htmlPages } from '../vite.config.js';

// Keep the temporary SSR bundle inside the project so it can resolve React.
const prerenderDir = await mkdtemp('node_modules/.prerender-');
try {
  await build();
  await build({ build: { ssr: true, outDir: prerenderDir } });
  const { renderPage } = await import(pathToFileURL(join(process.cwd(), prerenderDir, 'prerender.js')).href);
  await Promise.all(htmlPages.map(async page => {
    const file = join('dist', page);
    const html = await readFile(file, 'utf8');
    await writeFile(file, renderHtml(html, renderPage));
  }));
  await Promise.all(['assets', 'model', 'vendor', 'robot-viewer.js', 'styles.css', 'pages.css'].map(path =>
    cp(path, join('dist', path), { recursive: true })
  ));
  await writeFile('dist/.nojekyll', '');
} finally {
  await rm(prerenderDir, { recursive: true, force: true });
}
