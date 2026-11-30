import { renderMermaidSVG } from 'beautiful-mermaid';

/**
 * Build-time Mermaid → SVG, without a headless browser (beautiful-mermaid lays out in pure JS).
 *
 * The raw output is post-processed so the inline SVG is compatible with a strict CSP and with
 * the site theme:
 * - its <style> block (Google Fonts @import + derived colour variables) is removed; the same
 *   variables are declared once in src/styles/global.css under `.diagram svg`;
 * - the root `style` attribute is removed (no 'unsafe-inline' needed for style-src-attr);
 * - width/height are kept: diagrams render at native size (readable text) and only scale
 *   down on wider screens (see the `.diagram svg` rules).
 * Colours point at CSS custom properties, so a theme switch restyles diagrams with no re-render.
 */

const FENCE = /```mermaid\s*\n([\s\S]*?)```/;

/** Extract the first ```mermaid fenced block from a Markdown body. */
export function extractMermaid(markdown: string | undefined): string | undefined {
  return markdown === undefined ? undefined : FENCE.exec(markdown)?.[1]?.trim();
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderDiagram(code: string, options: { id: string; title: string }): string {
  const raw = renderMermaidSVG(code, {
    bg: 'var(--c-bg)',
    fg: 'var(--c-fg)',
    transparent: true,
    padding: 16,
  });

  const titleId = `${options.id}-title`;
  const svg = raw
    .replace(/<style>[\s\S]*?<\/style>/, '')
    .replace(/<svg([^>]*?)\sstyle="[^"]*"/, '<svg$1')
    .replace(
      /<svg/,
      `<svg role="img" aria-labelledby="${titleId}" preserveAspectRatio="xMidYMid meet"`,
    )
    .replace(/(<svg[^>]*>)/, `$1<title id="${titleId}">${escapeXml(options.title)}</title>`)
    // Marker ids must stay unique if several diagrams ever share a page.
    .replaceAll('id="arrowhead"', `id="${options.id}-arrowhead"`)
    .replaceAll('url(#arrowhead)', `url(#${options.id}-arrowhead)`)
    .replaceAll('id="arrowhead-start"', `id="${options.id}-arrowhead-start"`)
    .replaceAll('url(#arrowhead-start)', `url(#${options.id}-arrowhead-start)`);

  if (/\sstyle=|<style|@import/.test(svg)) {
    throw new Error(
      `Diagram "${options.id}" still contains inline styles: update src/lib/diagram.ts`,
    );
  }
  return svg;
}
