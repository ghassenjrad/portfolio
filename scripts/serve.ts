/**
 * Minimal static server for dist/ that applies the production headers from dist/_headers
 * (CSP, HSTS…). Used for local checks and Lighthouse CI, so audits see the real CSP.
 *
 *   node scripts/serve.ts [--port 4322]
 */
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: { port: { type: 'string', default: '4322' } } });
const ROOT = 'dist';

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
};

/** Parse Cloudflare `_headers`: blocks of "pattern" followed by indented "Name: value". */
async function loadHeaderRules(): Promise<{ pattern: RegExp; headers: [string, string][] }[]> {
  const text = await readFile(join(ROOT, '_headers'), 'utf8');
  const rules: { pattern: RegExp; headers: [string, string][] }[] = [];
  for (const line of text.split('\n')) {
    if (line.startsWith('#') || line.trim() === '') continue;
    if (!line.startsWith(' ')) {
      const source = line.trim().replaceAll('.', '\\.').replaceAll('*', '.*');
      rules.push({ pattern: new RegExp(`^${source}$`), headers: [] });
    } else {
      const index = line.indexOf(':');
      rules.at(-1)?.headers.push([line.slice(0, index).trim(), line.slice(index + 1).trim()]);
    }
  }
  return rules;
}

const rules = await loadHeaderRules();

async function resolveFile(pathname: string): Promise<string | undefined> {
  const safe = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, '');
  if (safe.startsWith('..')) return undefined;
  for (const candidate of [safe, join(safe, 'index.html'), `${safe}.html`]) {
    const full = join(ROOT, candidate);
    try {
      if ((await stat(full)).isFile()) return full;
    } catch {
      /* try next candidate */
    }
  }
  return undefined;
}

createServer((req, res) => {
  void (async () => {
    const { pathname } = new URL(req.url ?? '/', 'http://localhost');
    for (const rule of rules) {
      if (rule.pattern.test(pathname)) for (const [k, v] of rule.headers) res.setHeader(k, v);
    }
    let file = await resolveFile(pathname);
    let status = 200;
    if (file === undefined) {
      status = 404;
      file = join(ROOT, pathname.startsWith('/en/') ? 'en/404.html' : '404.html');
    }
    res.writeHead(status, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  })();
}).listen(Number(values.port), () => {
  console.warn(`serving ${ROOT}/ with production headers on http://localhost:${values.port}`);
});
