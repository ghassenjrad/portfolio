/**
 * WCAG 2.2 contrast check of the design tokens, in both themes.
 * Reads the `light-dark(<light>, <dark>)` pairs from src/styles/tokens.css and checks every
 * foreground/background combination actually used by the components.
 *
 *   node scripts/check-contrast.ts
 */
import { readFile } from 'node:fs/promises';

const css = await readFile('src/styles/tokens.css', 'utf8');
const tokens = new Map<string, { light: string; dark: string }>();
for (const [, name = '', light = '', dark = ''] of css.matchAll(
  /--c-([\w-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/gi,
)) {
  tokens.set(name, { light, dark });
}

/** [foreground, background, minimum ratio, where it is used] */
const PAIRS: [string, string, number, string][] = [
  ['fg', 'bg', 4.5, 'body text'],
  ['fg', 'surface', 4.5, 'card titles'],
  ['muted', 'bg', 4.5, 'secondary text'],
  ['muted', 'surface', 4.5, 'card summaries'],
  ['muted', 'subtle', 4.5, 'badges'],
  ['accent', 'bg', 4.5, 'accent text, eyebrows'],
  ['accent', 'surface', 4.5, 'card hover title'],
  ['accent-fg', 'accent', 4.5, 'primary button'],
  ['accent', 'bg', 3, 'focus ring (non-text, 1.4.11)'],
];

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r = 0, g = 0, b = 0] = channels.map((c) =>
    c <= 0.039_28 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

let failures = 0;
for (const theme of ['light', 'dark'] as const) {
  for (const [fg, bg, min, usage] of PAIRS) {
    const f = tokens.get(fg)?.[theme];
    const b = tokens.get(bg)?.[theme];
    if (f === undefined || b === undefined) throw new Error(`Unknown token ${fg} or ${bg}`);
    const value = ratio(f, b);
    const ok = value >= min;
    if (!ok) failures += 1;
    console.warn(
      `${ok ? 'pass' : 'FAIL'}  ${theme.padEnd(5)}  ${`${fg} on ${bg}`.padEnd(26)} ${value.toFixed(2).padStart(5)}:1  (min ${String(min)})  ${usage}`,
    );
  }
}

if (failures > 0) {
  console.error(`${String(failures)} contrast failure(s)`);
  process.exitCode = 1;
}
