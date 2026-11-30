# CLAUDE.md

Guide for AI-assisted sessions on this repo. Keep it up to date when conventions change.

## Project

Personal site + portfolio of Ghassen Jrad (DevOps engineer). Static Astro site, FR (default, no
prefix) + EN (`/en/`). The repo itself is part of the portfolio: code, CI and infra must be as
clean as the UI.

**Source of truth for content: the CV** (kept locally in `docs/`, git-ignored). Never invent
experience, figures, dates or skills (education only has years in the CV: no months). Geoptis
content stays generic: no product name, internal names, IPs, hostnames or topology. The phone
number is never displayed on pages (it only appears inside the downloadable CV PDF, by choice
of the owner).

## Toolchain

- Node 24 LTS (`.nvmrc`), pnpm via Corepack (`packageManager` in `package.json`).
- pnpm settings live in `pnpm-workspace.yaml` (`minimumReleaseAge`, `saveExact`, `allowBuilds`,
  security `overrides`). A version younger than 3 days is refused: pick an older one rather
  than adding an exclusion.
- TypeScript pinned to 6.0.x: `@astrojs/check` and `typescript-eslint` do not support TS 7 yet.
- ESLint 10 flat config; a11y via `eslint-plugin-jsx-a11y-x` (ESLint 10 fork). Two documented,
  scoped exceptions in `eslint.config.js` (Astro's `JSX.Element` is `any`; tabindex allowed on
  `role="region"` for scrollable diagrams). Do not add more without a written reason.
- Scripts in `scripts/*.ts` run with Node's native type stripping (`node scripts/x.ts`).
- On Windows Git Bash, prefix commands that pass URL paths (`/en/`) with `MSYS_NO_PATHCONV=1`.

## Commands

| Command                                    | What it does                                                   |
| ------------------------------------------ | -------------------------------------------------------------- |
| `pnpm dev`                                 | Dev server (:4321)                                             |
| `pnpm build`                               | `astro build` + `scripts/postbuild.ts` (CSP, `_headers`)       |
| `pnpm serve`                               | Serve `dist/` with production headers (:4322)                  |
| `pnpm check`                               | format:check + lint + typecheck + contrast + build             |
| `pnpm lint` / `lint:fix`                   | ESLint, zero warnings allowed                                  |
| `pnpm typecheck`                           | `astro check` (TS strictest)                                   |
| `pnpm check:contrast`                      | WCAG contrast of token pairs, both themes                      |
| `pnpm a11y`                                | axe-core on every sitemap page + 404 (needs `pnpm serve`)      |
| `pnpm lhci:mobile` / `lhci:desktop`        | Lighthouse CI, blocking thresholds (`lighthouserc.json`)       |
| `pnpm screenshots -- --base <url> <paths>` | 375/768/1440 px × light/dark, fails on console errors/overflow |

## Structure

- `src/content/` + `src/content.config.ts`: bilingual Zod-validated collections. One project =
  one `src/content/projects/<slug>.md` (frontmatter `{ fr, en }` fields + optional Mermaid body).
- `src/i18n/`: `fr.ts` is the reference dictionary; `en.ts` must satisfy its shape.
  Localised routes: `/projets/<slug>/` (fr), `/en/projects/<slug>/` (en) via `ROUTES`.
- `src/components/`: `layout/` (header, footer, SEO, theme), `sections/` (home), `ui/` (atoms),
  `HomePage`, `ProjectPage`, `NotFoundPage`. Pages in `src/pages/` are thin wrappers.
- `src/lib/`: content accessors, `diagram.ts` (Mermaid → CSP-safe SVG), `og.ts` (Satori),
  `jsonld.ts`, `site.ts` (identity, links, placeholders marked `TODO(placeholder)`).
- `scripts/security-headers.ts` is the single source of HTTP headers for Cloudflare and nginx.

## Rules

- Never disable a lint/type rule to make something pass: fix the cause.
- Every step ends green on `pnpm check`, then a Conventional Commit (`feat(ui): …`, `ci: …`).
  Hooks: lefthook (prettier + eslint on staged files, commitlint, typecheck on pre-push).
- Styling: only semantic tokens from `src/styles/tokens.css` (`bg-bg`, `text-fg`, `text-muted`,
  `border-border`, `text-accent`…). Tailwind's palette is removed. No raw hex colours or
  arbitrary values in components.
- One accent colour only. No gradients, glassmorphism, emoji icons or skill percentages.
- Zero client JS by default. Existing scripts: theme bootstrap (inline), theme toggle, email
  reveal. Any inline script/style changes the CSP hashes (regenerated at build). Never use
  `style=""` attributes or `innerHTML`: the build / Trusted Types will reject them.
- Astro strips whitespace between tags: use margins/gaps, not spaces, between inline elements.
- UI strings live in `src/i18n/*.ts`, never hard-coded in components.
- Accessibility: WCAG 2.2 AA, visible focus, semantic HTML, `prefers-reduced-motion` respected.
- GitHub Actions are pinned to full commit SHAs (peeled tag SHAs, not tag objects).
