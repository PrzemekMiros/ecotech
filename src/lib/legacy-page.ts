import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import pages from '../data/legacy-pages.json';

// Used only while prerendering and by the local development server.
export async function legacyPageResponse(pathname: string) {
  const page = pages.find(entry => entry.path.replace(/\/$/, '') === pathname.replace(/\/$/, ''));
  if (!page) throw new Error(`Missing legacy snapshot: ${pathname}`);
  const html = await readFile(resolve('src/data/legacy-pages', page.file), 'utf8');
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
