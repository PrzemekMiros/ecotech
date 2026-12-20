import rows from '../data/seo-migration.json' with { type: 'json' };
import exceptions from '../data/seo-migration-exceptions.json' with { type: 'json' };

export const migrationRows = rows;
export const migrationExceptions = exceptions;
const skipped = new Set(exceptions.skippedRows);
const exact = new Map(rows.map(row => [row.path, row]));
export const pathKey = path => path.replace(/\/$/, '') || '/';
const keepByPreview = new Map(rows.filter(row => row.action === 'keep').map(row => [pathKey(row.preview), row.path]));

// Exact matches take precedence: the workbook distinguishes a few slash variants.
export function migrationRule(pathname) {
  const row = exact.get(pathname) ?? exact.get(pathname.endsWith('/') ? pathKey(pathname) : `${pathname}/`);
  return row && !skipped.has(row.row) ? row : null;
}

export function preservedPath(pathname) {
  return keepByPreview.get(pathKey(pathname)) ?? pathname;
}

export function aliasesFor(preview) {
  return rows.filter(row => row.action === 'keep' && pathKey(row.preview) === pathKey(preview) && pathKey(row.path) !== pathKey(preview)).map(row => row.path);
}

export function migrationResponse(request) {
  const rule = migrationRule(new URL(request.url).pathname);
  if (rule?.action === 'redirect') {
    return new Response(null, { status: 301, headers: { Location: rule.target } });
  }
  if (rule?.action === 'gone') {
    const body = '<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>410 — Strona usunięta | Eco Tech Group</title><main><h1>Strona została trwale usunięta</h1><p>Ten adres nie jest już dostępny.</p><a href="/">Strona główna</a></main></html>';
    return new Response(request.method === 'HEAD' ? null : body, { status: 410, headers: {
      'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=300'
    } });
  }
  return null;
}

export function includeMigrationSitemap(pathname) {
  const rule = migrationRule(pathname);
  return !['redirect', 'gone'].includes(rule?.action)
    && !exceptions.missingContentRows.includes(rule?.row)
    && pathKey(preservedPath(pathname)) === pathKey(pathname);
}
