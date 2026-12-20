import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { migrationRows, migrationExceptions, migrationResponse, migrationRule, includeMigrationSitemap, pathKey } from '../src/lib/seo-migration.mjs';
import legacyPages from '../src/data/legacy-pages.json' with { type: 'json' };
import legacyAssets from '../src/data/legacy-assets.json' with { type: 'json' };

const origin = process.env.BASE_URL ?? 'http://127.0.0.1:4321';
const skipped = new Set([...migrationExceptions.skippedRows, ...migrationExceptions.missingContentRows]);
const failures = [];
const counts = {};
const { default: edge } = await import('../.netlify/v1/edge-functions/middleware/middleware.mjs');
for (const row of migrationRows) {
  if (skipped.has(row.row)) continue;
  const response = migrationResponse(new Request(origin + row.path));
  if (row.action === 'redirect') {
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('location'), row.target);
    assert.notEqual(new URL(row.target).pathname, row.path);
  } else if (row.action === 'gone') {
    assert.equal(response.status, 410);
    assert.equal(migrationResponse(new Request(origin + row.path, { method: 'HEAD' })).body, null);
    assert.equal(includeMigrationSitemap(row.path), false);
  } else assert.equal(response, null);
}
for (const row of migrationExceptions.skippedRows) assert.equal(migrationRule(migrationRows.find(entry => entry.row === row).path), null);

// Every retained product alias must contain the same visible main content.
for (const row of migrationRows.filter(row => row.action === 'keep' && row.path !== row.preview && row.path.startsWith('/rura-'))) {
  const before = await fs.readFile(`dist${row.preview}index.html`, 'utf8');
  const after = await fs.readFile(`dist${row.path}index.html`, 'utf8');
  assert.equal(after.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1], before.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1], row.path);
  assert.ok(after.includes(`rel="canonical" href="https://ecotechgroup.pl${row.path}"`), row.path);
}
const sitemap = await fs.readFile('dist/sitemap-0.xml', 'utf8');
for (const row of migrationRows) {
  const url = `https://ecotechgroup.pl${pathKey(row.path) === '/' ? '/' : pathKey(row.path) + '/'}`;
  if (row.action === 'gone') assert.ok(!sitemap.includes(`<loc>${url}</loc>`), row.path);
}
for (const page of legacyPages) {
  const html = await fs.readFile(`dist${pathKey(page.path)}/index.html`, 'utf8');
  assert.ok(html.includes('<main'), page.path);
  assert.ok(!html.includes('https://ecotechgroup.pl/wp-content/'), `Remote asset: ${page.path}`);
}
for (const asset of legacyAssets) await fs.access(`dist${decodeURI(asset.path)}`);

// Edge responses and SSR HTTP checks never follow redirects: a final 200 is not a pass.
let index = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (index < migrationRows.length) {
    const row = migrationRows[index++];
    if (skipped.has(row.row)) continue;
    try {
      const request = new Request(origin + row.path, { headers: { Accept: 'text/html' } });
      // Exercise the real compiled Netlify middleware against the built CDN files.
      // Only SSR pages need the running Astro server as an upstream.
      const response = await edge(request, { next: async () => {
        try {
          const html = await fs.readFile(`dist${pathKey(row.path) === '/' ? '' : pathKey(row.path)}/index.html`, 'utf8');
          return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
        } catch (error) {
          if (error.code !== 'ENOENT') throw error;
          return fetch(request, { redirect: 'manual', signal: AbortSignal.timeout(60000) });
        }
      } });
      const expected = row.action === 'redirect' ? 301 : row.action === 'gone' ? 410 : 200;
      assert.equal(response.status, expected, `row ${row.row}: ${row.path}`);
      if (expected === 301) assert.equal(response.headers.get('location'), row.target);
      if (expected === 200) {
        const html = await response.text();
        assert.ok(/<main\b/.test(html), `No main content: ${row.path}`);
        assert.ok(!/404|not found|nie znaleziono/i.test(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? ''), `Soft 404: ${row.path}`);
      } else await response.body?.cancel();
      counts[expected] = (counts[expected] ?? 0) + 1;
    } catch (error) { failures.push({ row: row.row, path: row.path, error: error.message }); }
  }
}));
await fs.writeFile('tmp/seo-verification.json', JSON.stringify({ origin, counts, skipped: [...skipped], failures }, null, 2));
console.log(JSON.stringify({ counts, skipped: [...skipped], failures }, null, 2));
assert.equal(failures.length, 0, 'Migration HTTP failures');
