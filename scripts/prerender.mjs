// Writes one static HTML file per route into dist/, with the page already rendered
// and its own title, description and canonical address. Run after `vite build`.
// Usage (from the project directory): node scripts/prerender.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://logicalnet.es';

const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
let html;
try {
  const { Shell, pageMeta } = await vite.ssrLoadModule('/src/App.tsx');
  const template = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
  const routes = ['/', ...Object.keys(pageMeta).filter((r) => r !== '/')];

  for (const route of routes) {
    const router = createMemoryRouter([{ path: '*', element: React.createElement(Shell) }], { initialEntries: [route] });
    const rendered = renderToString(React.createElement(RouterProvider, { router }));
    const meta = pageMeta[route];
    html = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`)
      .replace(/(<meta name="description" content=")[^"]*(")/, `$1${meta.description}$2`)
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${origin}${route === '/' ? '' : route}$2`)
      .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${meta.title}$2`)
      .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${meta.description}$2`)
      .replace('<div id="root"></div>', `<div id="root">${rendered}</div>`);
    if (!html.includes(rendered.slice(0, 200))) throw new Error(`root container not found in template for ${route}`);
    const target = route === '/' ? 'index.html' : `${route.slice(1)}/index.html`;
    fs.mkdirSync(path.dirname(path.join(root, 'dist', target)), { recursive: true });
    fs.writeFileSync(path.join(root, 'dist', target), html);
    console.log(`prerendered ${route} -> dist/${target}`);
  }
} finally {
  await vite.close();
}
