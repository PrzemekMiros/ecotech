import pages from '../src/data/legacy-pages.json' with { type: 'json' };

// One build-only renderer, explicit paths from the imported migration inventory.
export default function legacyPages() {
  return {
    name: 'ecotech-legacy-pages',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        for (const page of pages) {
          // These existing routes delegate to the snapshot renderer themselves.
          if (['/do-pobrania/', '/praca/'].includes(page.path)) continue;
          injectRoute({ pattern: page.path, entrypoint: './src/templates/LegacyPage.astro', prerender: true });
        }
      }
    }
  };
}
