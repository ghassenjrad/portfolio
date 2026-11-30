/**
 * Visual check: full-page screenshots of every given path at 375 / 768 / 1440 px,
 * in light and dark themes. Requires a running server (`pnpm preview`).
 *
 *   node scripts/screenshots.ts [--base http://localhost:4321] [--out .screenshots] [/ /en/ …]
 */
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

import { chromium } from 'playwright';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    base: { type: 'string', default: 'http://localhost:4321' },
    out: { type: 'string', default: '.screenshots' },
    'full-page': { type: 'boolean', default: true },
  },
});

const paths = positionals.length > 0 ? positionals : ['/'];
const widths = [375, 768, 1440] as const;
const schemes = ['light', 'dark'] as const;

await mkdir(values.out, { recursive: true });
const browser = await chromium.launch();
const errors: string[] = [];

try {
  for (const scheme of schemes) {
    for (const width of widths) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: scheme,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      page.on('console', (msg) => {
        if (msg.type() === 'error' || msg.type() === 'warning')
          errors.push(`${msg.type()}: ${msg.text()}`);
      });
      page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

      for (const path of paths) {
        await page.goto(new URL(path, values.base).href, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        if (overflow) errors.push(`horizontal overflow on ${path} at ${String(width)}px`);
        const name = `${path.replaceAll('/', '_') || 'root'}-${String(width)}-${scheme}.png`;
        await page.screenshot({ path: join(values.out, name), fullPage: values['full-page'] });
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
}

if (errors.length > 0) {
  console.error([...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else {
  console.warn(
    `OK: ${String(paths.length * widths.length * schemes.length)} screenshots in ${values.out}`,
  );
}
