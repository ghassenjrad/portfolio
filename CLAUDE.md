# CLAUDE.md

Guide for AI-assisted sessions on this repo. Keep it up to date when conventions change.

## Project

Personal site + portfolio of Ghassen Jrad (DevOps engineer). Static Astro site, FR (default, no prefix) + EN (`/en/`).
The repo itself is part of the portfolio: code, CI and infra must be as clean as the UI.

**Source of truth for content: the CV** (kept locally in `docs/`, git-ignored). Never invent experience,
figures or skills. Geoptis content must stay generic: no internal names, IPs, hostnames or topology.
The phone number is never displayed on the site (it only appears inside the downloadable CV PDF).

## Toolchain

- Node 24 LTS (`.nvmrc`), pnpm via Corepack (`packageManager` in `package.json`).
- pnpm settings live in `pnpm-workspace.yaml` (`minimumReleaseAge`, `saveExact`, `allowBuilds`).
  A version younger than 3 days is refused: pick an older one rather than adding an exclusion.
- TypeScript is pinned to 6.0.x: `@astrojs/check` and `typescript-eslint` do not support TS 7 yet.
- ESLint 10 flat config; a11y rules via `eslint-plugin-jsx-a11y-x` (ESLint 10 compatible fork).

## Commands

| Command                        | What it does                                                      |
| ------------------------------ | ----------------------------------------------------------------- |
| `pnpm dev`                     | Dev server                                                        |
| `pnpm build`                   | Static build into `dist/`                                         |
| `pnpm preview`                 | Serve `dist/`                                                     |
| `pnpm lint` / `lint:fix`       | ESLint, zero warnings allowed                                     |
| `pnpm typecheck`               | `astro check` (TS strictest)                                      |
| `pnpm format` / `format:check` | Prettier                                                          |
| `pnpm check`                   | format:check + lint + typecheck + build (run before every commit) |

## Rules

- Never disable a lint/type rule to make something pass: fix the cause.
- Every step ends green on `pnpm check`, then a Conventional Commit (`feat(ui): …`, `ci: …`).
  Hooks: lefthook (prettier + eslint on staged files, commitlint, typecheck on pre-push).
- Styling: only semantic design tokens from `src/styles/tokens.css` (`bg-bg`, `text-fg`, `text-muted`,
  `border-border`, `text-accent`…). No raw hex colors or arbitrary values in components.
- One accent colour only. No gradients, glassmorphism, emoji icons or skill percentages.
- Zero client JS by default. Allowed inline scripts: theme bootstrap, theme toggle, email reveal,
  hero prompt. Any new inline script changes the CSP hashes (generated at build, see Security).
- UI strings live in `src/i18n/*.ts`, never hard-coded in components.
- Accessibility: WCAG 2.2 AA, visible focus, semantic HTML, `prefers-reduced-motion` respected.
