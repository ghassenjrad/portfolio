/**
 * Accessibility audit with axe-core (WCAG 2.0/2.1/2.2 A + AA) on every page of the sitemap
 * plus the 404 pages, in light and dark themes. Also checks that the first Tab lands on the
 * skip link. Requires a running server (`pnpm serve`).
 *
 *   node scripts/a11y.ts [--base http://localhost:4322]
 */
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

import { AxeBuilder } from '@axe-core/playwright';
import { chromium } from 'playwright';

const { values } = parseArgs({
  options: { base: { type: 'string', default: 'http://localhost:4322' } },
});

const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
const paths = [
  ...[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc = '']) => new URL(loc).pathname),
  '/404.html',
  '/en/404.html',
];

const browser = await chromium.launch();
let violations = 0;

try {
  for (const scheme of ['light', 'dark'] as const) {
    const context = await browser.newContext({ colorScheme: scheme, reducedMotion: 'reduce' });
    const page = await context.newPage();
    for (const path of paths) {
      await page.goto(new URL(path, values.base).href, { waitUntil: 'networkidle' });
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
        .analyze();
      for (const v of result.violations) {
        violations += 1;
        console.error(`[${scheme}] ${path}  ${v.id} (${v.impact ?? 'n/a'}): ${v.help}`);
        for (const node of v.nodes.slice(0, 3)) console.error(`    ${node.target.join(' ')}`);
      }

      await page.keyboard.press('Tab');
      const first = await page.evaluate(() => document.activeElement?.getAttribute('href'));
      if (first !== '#main') {
        violations += 1;
        console.error(
          `[${scheme}] ${path}  first Tab stop is ${String(first)}, expected the skip link`,
        );
      }
    }
    await context.close();
  }
} finally {
  await browser.close();
}

if (violations > 0) {
  console.error(`${String(violations)} accessibility issue(s)`);
  process.exitCode = 1;
} else {
  console.warn(`a11y: ${String(paths.length)} pages × 2 themes, no violations`);
}
