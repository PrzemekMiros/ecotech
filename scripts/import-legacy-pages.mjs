// Explicit, offline-reproducible snapshot import. Never runs as part of a build.
// First run: fetches original pages. Further runs reuse tmp/legacy-pages.
import fs from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'node-html-parser';
import { migrationRows, migrationExceptions } from '../src/lib/seo-migration.mjs';

const origin = 'https://ecotechgroup.pl';
const excluded = new Set([...migrationExceptions.missingContentRows, ...migrationExceptions.keepInsteadOfRestoreRows]);
const rows = migrationRows.filter(row => row.action === 'restore' && !excluded.has(row.row));
const assetUrls = new Map();
const assetKinds = new Map();
const assetOutput = key => /\/cache\/autoptimize\/[^/]+\.php$/.test(key) ? key.replace(/\.php$/, assetKinds.get(key) === 'js' ? '.js' : '.css') : key;
const assetErrors = [];
const pages = [];
// Original gallery link is broken; the image displayed beside it is available.
const assetCorrections = new Map([
  ['/wp-content/uploads/2021/05/Rury-stalowe-ze-szwem-spiralnym-.jpeg', '/wp-content/uploads/2022/06/Rury-stalowe-ze-szwem-spiralnym-.jpeg']
]);
await fs.mkdir('src/data/legacy-pages', { recursive: true });
await fs.mkdir('tmp/legacy-pages', { recursive: true });

function assetUrl(value, base = origin) {
  try {
    const url = new URL(value.replaceAll('&amp;', '&'), base);
    if (url.hostname !== 'ecotechgroup.pl' || !/^\/(?:en\/)?wp-(?:content|includes)\//.test(url.pathname)) return null;
    if (!/\.(?:css|js|mjs|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|eot|otf|pdf|docx?|xlsx?|zip|mp4)$/i.test(url.pathname) && !/\/cache\/autoptimize\/[^/]+\.php$/.test(url.pathname)) return null;
    if (!assetUrls.has(url.pathname)) assetUrls.set(url.pathname, url.href);
    return url;
  } catch { return null; }
}

function discover(text, base) {
  for (const match of text.matchAll(/(?:https?:)?\/\/ecotechgroup\.pl\/(?:en\/)?wp-(?:content|includes)\/[^\s"'<>\\)]+/g)) assetUrl(match[0], base);
  for (const match of text.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)) assetUrl(match[1], base);
  // WordPress ES module imports and CSS @imports can be relative.
  for (const match of text.matchAll(/(?:from\s*|import\s*|@import\s*)["']([^"']+)["']/g)) assetUrl(match[1], base);
}

const localAssets = text => text.replace(/(?:(?:https?:)?\/\/ecotechgroup\.pl)?\/(?:en\/)?wp-(?:content|includes)\//g, (match, offset) => {
  if (/\/legacy-assets(?:\/en)?$/.test(text.slice(0, offset))) return match;
  return '/legacy-assets' + match.replace(/^(?:https?:)?\/\/ecotechgroup\.pl/, '');
}).replace(/\/legacy-assets(\/(?:en\/)?wp-content\/cache\/autoptimize\/[^\s"'<>?]+\.php)/g, (_, key) => '/legacy-assets' + assetOutput(key));

for (const row of rows) {
  let html;
  const cached = `tmp/legacy-pages/${row.row}.html`;
  try { html = await fs.readFile(cached, 'utf8'); }
  catch {
    const response = await fetch(origin + row.path, { signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error(`Cannot restore row ${row.row}: HTTP ${response.status}`);
    html = await response.text();
    await fs.writeFile(cached, html);
  }
  for (const [broken, replacement] of assetCorrections) html = html.replaceAll(broken, replacement);
  const doc = parse(html);
  if (!doc.querySelector('main') || /404|not found|nie znaleziono/i.test(doc.querySelector('title')?.text ?? '')) throw new Error(`Missing original content: ${row.path}`);
  // Keep the original markup, text and styling; remove WordPress-only discovery URLs.
  for (const link of doc.querySelectorAll('link')) {
    if (/api\.w\.org|EditURI|shortlink|alternate/.test(link.getAttribute('rel') ?? '') && /wp-json|xmlrpc|feed|\?p=/.test(link.getAttribute('href') ?? '')) link.remove();
  }
  doc.querySelector('link[rel="canonical"]')?.setAttribute('href', origin + (row.path.endsWith('/') ? row.path : row.path + '/'));
  doc.querySelector('meta[property="og:url"]')?.setAttribute('content', origin + (row.path.endsWith('/') ? row.path : row.path + '/'));
  for (const link of doc.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');
    if (/^https?:\/\/ecotechgroup\.pl(?:\/|$)/.test(href)) link.setAttribute('href', href.replace(/^https?:\/\/ecotechgroup\.pl/, '') || '/');
  }
  // Retain forms visually, but use the new site's existing lead endpoint.
  for (const script of doc.querySelectorAll('script[src]')) {
    const src = script.getAttribute('src');
    if (/contact-form-7|google\.com\/recaptcha\/api/.test(src) || /^(swv|contact-form-7|wpcf7-recaptcha)-js$/.test(script.getAttribute('id') ?? '')) { script.remove(); continue; }
    if (src.startsWith('data:text/javascript;base64,') && !doc.querySelector('.cookie-alert') && Buffer.from(src.split(',')[1], 'base64').toString('utf8').includes('var cookieAlert')) { script.remove(); continue; }
    if (src.includes('/cache/autoptimize/')) assetKinds.set(new URL(src, origin + row.path).pathname, 'js');
  }
  // The original global banner script also runs on pages without the banner.
  for (const script of doc.querySelectorAll('script:not([src])')) {
    script.set_content(script.innerHTML.replace("const textElement = document.querySelector('.txt-one');", "const textElement = document.querySelector('.txt-one'); if (!textElement) return;"));
  }
  if (doc.querySelector('form.wpcf7-form')) doc.querySelector('body')?.insertAdjacentHTML('beforeend', '<script src="/legacy/form.js" defer></script>');
  html = doc.toString();
  discover(html, origin + row.path);
  // Asset links have already been made relative above.
  for (const node of doc.querySelectorAll('[src],[href],[srcset],[data-src],[data-srcset]')) {
    for (const attr of ['src', 'href', 'data-src']) if (node.getAttribute(attr)) assetUrl(node.getAttribute(attr), origin + row.path);
    for (const attr of ['srcset', 'data-srcset']) for (const entry of (node.getAttribute(attr) ?? '').split(',')) assetUrl(entry.trim().split(/\s+/)[0], origin + row.path);
  }
  await fs.writeFile(`src/data/legacy-pages/${row.row}.html`, localAssets(html));
  pages.push({ row: row.row, path: row.path, file: `${row.row}.html`, title: doc.querySelector('title')?.text });
}

const finished = new Set();
while (finished.size < assetUrls.size) {
  const batch = [...assetUrls].filter(([key]) => !finished.has(key)).slice(0, 4);
  await Promise.all(batch.map(async ([key, source]) => {
    finished.add(key);
    const destination = path.resolve('public/legacy-assets', '.' + decodeURI(assetOutput(key)));
    if (!destination.startsWith(path.resolve('public') + path.sep)) throw new Error(`Invalid asset path: ${key}`);
    try {
      let bytes;
      try { bytes = await fs.readFile(destination); }
      catch {
        const response = await fetch(source, { signal: AbortSignal.timeout(30000) });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        if (/text\/html/.test(response.headers.get('content-type') ?? '')) throw new Error('HTML instead of asset');
        bytes = Buffer.from(await response.arrayBuffer());
      }
      if (/\.(?:css|m?js|php)$/.test(key)) {
        let text = bytes.toString('utf8');
        discover(text, source);
        bytes = Buffer.from(localAssets(text));
      }
      await fs.mkdir(path.dirname(destination), { recursive: true });
      await fs.writeFile(destination, bytes);
    } catch (error) { assetErrors.push({ source, error: error.message }); }
  }));
  if (finished.size % 40 === 0) console.log(`Assets ${finished.size}/${assetUrls.size}`);
}
await fs.writeFile('src/data/legacy-pages.json', JSON.stringify(pages, null, 2) + '\n');
await fs.writeFile('src/data/legacy-assets.json', JSON.stringify([...assetUrls].map(([key, source]) => ({ source, path: '/legacy-assets' + assetOutput(key) })), null, 2) + '\n');
await fs.writeFile('tmp/legacy-asset-report.json', JSON.stringify({ total: finished.size, errors: assetErrors }, null, 2));
console.log(`Restored ${pages.length} pages; assets ${finished.size}, failures ${assetErrors.length}`);
if (assetErrors.length) process.exitCode = 1;
