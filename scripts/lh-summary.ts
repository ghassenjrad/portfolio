/**
 * Prints a score table from Lighthouse CI reports (.lighthouseci/reports/manifest.json),
 * using the representative (median) run of each URL.
 *
 *   node scripts/lh-summary.ts
 */
import { readFile } from 'node:fs/promises';

interface ManifestEntry {
  url: string;
  isRepresentativeRun: boolean;
  jsonPath: string;
  summary: Record<string, number>;
}

const manifest = JSON.parse(
  await readFile('.lighthouseci/reports/manifest.json', 'utf8'),
) as ManifestEntry[];

const rows = await Promise.all(
  manifest
    .filter((entry) => entry.isRepresentativeRun)
    .map(async (entry) => {
      const report = JSON.parse(await readFile(entry.jsonPath, 'utf8')) as {
        audits: Record<string, { numericValue?: number }>;
      };
      const pct = (key: string): string => String(Math.round((entry.summary[key] ?? 0) * 100));
      const lcp = report.audits['largest-contentful-paint']?.numericValue ?? 0;
      const cls = report.audits['cumulative-layout-shift']?.numericValue ?? 0;
      return `| ${new URL(entry.url).pathname} | ${pct('performance')} | ${pct('accessibility')} | ${pct('best-practices')} | ${pct('seo')} | ${(lcp / 1000).toFixed(2)} s | ${cls.toFixed(3)} |`;
    }),
);

console.warn(
  [
    '| Page | Perf | A11y | Best practices | SEO | LCP | CLS |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...rows,
  ].join('\n'),
);
