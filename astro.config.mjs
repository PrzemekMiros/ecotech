import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { isExcludedFromIndexing } from './src/lib/indexing.mjs';
import { migrationRows, migrationExceptions, includeMigrationSitemap } from './src/lib/seo-migration.mjs';
import legacyPages from './scripts/legacy-pages-integration.mjs';

export default defineConfig({
  site: 'https://ecotechgroup.pl',
  output: 'server',
  // Negotiate Markdown at request time for prerendered pages as well as SSR pages.
  adapter: netlify({ edgeMiddleware: true }),
  image: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }]
  },
  integrations: [legacyPages(), sitemap({
    customPages: migrationRows.filter(row => ['keep', 'restore'].includes(row.action) && !migrationExceptions.missingContentRows.includes(row.row)).map(row => `https://ecotechgroup.pl${row.path.endsWith('/') ? row.path : row.path + '/'}`),
    filter: (page) => !isExcludedFromIndexing(new URL(page).pathname) && includeMigrationSitemap(new URL(page).pathname)
  })],
  vite: {
    plugins: [tailwindcss()]
  }
});
