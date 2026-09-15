import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { load } from 'cheerio';
import { pageMetadata, missingMetadata } from '../src/pageMetadata.js';

// Render the same React tree used by visitors. No live rates are fetched at build time.
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
try {
  const { default: SiteRoutes } = await server.ssrLoadModule('/src/SiteRoutes.jsx');
  const template = await readFile('dist/index.html', 'utf8');
  const manifest = JSON.parse(await readFile('dist/manifest.json', 'utf8')); 
  for (const [path, metadata] of [...Object.entries(pageMetadata), ['/404', missingMetadata]]) {
    const $ = load(template);
    const url = `https://kursnalista.live${path === '/' ? '/' : path}`;
    $('#root').html(renderToString(createElement(StaticRouter, { location: path }, createElement(SiteRoutes))));
    $('title').text(metadata.title);
    $('meta[name="title"], meta[property="og:title"], meta[name="twitter:title"]').attr('content', metadata.title);
    $('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').attr('content', metadata.description);
    $('link[rel="canonical"]').attr('href', url);
    $('meta[property="og:url"], meta[name="twitter:url"]').attr('content', url);
    if (path === '/404') $('meta[name="robots"]').attr('content', 'noindex, follow');
    const target = path === '/' ? 'dist/index.html' : path === '/404' ? 'dist/404.html' : `dist${path}/index.html`;
    if (path !== '/' && path !== '/404') await mkdir(`dist${path}`, { recursive: true });
    let html = $.html();
    for (const [source, asset] of Object.entries(manifest)) {
      if (source.startsWith('src/assets/')) html = html.replaceAll(`/${source}`, `/${asset.file}`);
    }
    await writeFile(target, html);
    console.log(`Rendered ${target}`);
  }
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pageMetadata).map(path => `  <url><loc>https://kursnalista.live${path === '/' ? '/' : path}</loc></url>`).join('\n')}\n</urlset>\n`);
} finally {
  await server.close();
}
