import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

import satori from 'satori';
import sharp from 'sharp';

import { OG_SIZE } from './site';

/**
 * Open Graph images (1200×630 PNG) generated at build time with Satori + Sharp.
 * Fixed brand colours on purpose: social previews do not follow the visitor's theme.
 * Values mirror the dark palette in src/styles/tokens.css.
 */

const COLORS = {
  bg: '#0a0a0b',
  fg: '#ededef',
  muted: '#a1a1aa',
  border: '#27272a',
  accent: '#34d399',
} as const;

const require = createRequire(import.meta.url);

async function font(specifier: string): Promise<Buffer> {
  return readFile(require.resolve(specifier));
}

const fontsPromise = Promise.all([
  font('@fontsource/geist/files/geist-latin-400-normal.woff'),
  font('@fontsource/geist/files/geist-latin-600-normal.woff'),
  font('@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff'),
]).then(([regular, semibold, mono]) => [
  { name: 'Geist', data: regular, weight: 400 as const, style: 'normal' as const },
  { name: 'Geist', data: semibold, weight: 600 as const, style: 'normal' as const },
  { name: 'Geist Mono', data: mono, weight: 400 as const, style: 'normal' as const },
]);

/** Minimal element factory for Satori (no React needed). */
interface Node {
  type: string;
  props: { style?: Record<string, string | number>; children?: (Node | string)[] | Node | string };
}
const h = (
  type: string,
  style: Record<string, string | number>,
  children?: (Node | string)[] | Node | string,
): Node => ({ type, props: children === undefined ? { style } : { style, children } });

export interface OgCard {
  /** Mono line at the top, e.g. "~/projects". */
  eyebrow: string;
  title: string;
  subtitle: string;
  footer: string;
}

export async function renderOgImage(card: OgCard): Promise<Buffer> {
  const tree = h(
    'div',
    {
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      boxSizing: 'border-box',
      backgroundColor: COLORS.bg,
      color: COLORS.fg,
      fontFamily: 'Geist',
      borderTop: `8px solid ${COLORS.accent}`,
    },
    [
      h('div', { display: 'flex', fontFamily: 'Geist Mono', fontSize: 28, color: COLORS.muted }, [
        h('span', { color: COLORS.accent, marginRight: 16 }, '$'),
        card.eyebrow,
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: 24 }, [
        h(
          'div',
          {
            fontSize: card.title.length > 48 ? 60 : 76,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: -2,
          },
          card.title,
        ),
        h('div', { fontSize: 32, color: COLORS.muted, lineHeight: 1.4 }, card.subtitle),
      ]),
      h(
        'div',
        {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `1px solid ${COLORS.border}`,
          paddingTop: 28,
          fontFamily: 'Geist Mono',
          fontSize: 24,
          color: COLORS.muted,
        },
        [h('span', { color: COLORS.fg }, 'Ghassen Jrad'), card.footer],
      ),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    ...OG_SIZE,
    fonts: await fontsPromise,
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
