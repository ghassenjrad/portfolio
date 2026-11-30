<!-- TODO(placeholder): replace `ghassen-jrad/portfolio` with the real GitHub owner/repo. -->

# ghassen-jrad.dev · personal site & portfolio

[![CI/CD](https://github.com/ghassen-jrad/portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/ghassen-jrad/portfolio/actions/workflows/ci.yml)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100%20%C2%B7%20100%20%C2%B7%20100%20%C2%B7%20100-047857)](#quality-gates)
[![License: MIT](https://img.shields.io/badge/code-MIT-047857)](LICENSE)
[![Renovate](https://img.shields.io/badge/renovate-enabled-047857?logo=renovatebot)](.github/renovate.json)

Personal site of **Ghassen Jrad**, DevOps engineer (Polytech Nantes 2026), in French and English.
The repository is part of the portfolio: the build, the security posture and the delivery pipeline
are treated with the same care as the UI.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/screenshot-dark.png" />
  <img alt="Home page of the site: terminal prompt, name, role, availability and call-to-action buttons" src=".github/assets/screenshot-light.png" width="1280" />
</picture>

## Highlights

- **Static and fast**: Astro, zero JavaScript by default (three tiny scripts: theme bootstrap,
  theme toggle, email reveal). Lighthouse 100 in every category, mobile and desktop, CLS 0.
- **Strict CSP without `unsafe-inline`**: every inline script/style is hashed at build time; the
  same generated headers ship to Cloudflare (`_headers`) and to nginx (Docker image).
- **Content as data**: Zod-validated, bilingual content collections. A project is one Markdown file.
- **Accessible**: WCAG 2.2 AA checked by axe on every page, in both themes; contrast of every
  design token pair checked by a script.
- **Delivery**: one gated GitHub Actions DAG → Cloudflare Pages (PR previews + production),
  multi-arch Docker image scanned by Trivy, hardened Helm chart validated with kubeconform.

## Stack

| Area       | Choice                                                                                               |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| Framework  | Astro 7 (static output), TypeScript 6 `strictest`                                                    |
| Styling    | Tailwind CSS 4, centralised design tokens (`light-dark()`), one accent colour                        |
| Content    | Astro Content Collections + Zod, FR/EN i18n routing                                                  |
| Fonts      | Geist / Geist Mono, self-hosted via the Astro Fonts API (no CDN)                                     |
| Diagrams   | Mermaid rendered to SVG at build time (beautiful-mermaid, no headless browser)                       |
| Images     | `astro:assets` (AVIF/WebP), OG images generated with Satori + Sharp                                  |
| Quality    | ESLint 10 (typescript-eslint strict, astro, jsx-a11y), Prettier, `astro check`, lefthook, commitlint |
| Testing    | Lighthouse CI, axe-core + Playwright, lychee, contrast script                                        |
| Hosting    | Cloudflare Pages (`wrangler pages deploy` from CI)                                                   |
| Containers | Multi-stage Dockerfile → `nginx-unprivileged`, Helm chart, Trivy                                     |
| Tooling    | Node 24 LTS, pnpm 12 (Corepack), Renovate                                                            |

**Why Cloudflare Pages rather than GitHub Pages?** GitHub Pages cannot send custom HTTP headers,
so no CSP/HSTS/Permissions-Policy and no A+ on securityheaders.com. Cloudflare Pages reads a
`_headers` file, has free preview deployments per branch, and deploys are driven from CI so that
production only moves when every gate is green.

## Repository layout

```text
.
├── .github/
│   ├── workflows/ci.yml        # CI/CD pipeline (single gated DAG)
│   └── renovate.json           # dependency updates (npm, actions, Docker digests)
├── deploy/helm/portfolio/      # Helm chart (bonus, not used in production)
├── docker/nginx.conf           # nginx server block for the image
├── public/                     # favicon, CV (PDF)
├── scripts/
│   ├── postbuild.ts            # CSP hashes → dist/_headers + nginx snippet
│   ├── security-headers.ts     # single source of truth for HTTP headers
│   ├── serve.ts                # static server applying production headers
│   ├── a11y.ts                 # axe-core audit, all pages, both themes
│   ├── check-contrast.ts       # WCAG contrast of design tokens
│   ├── screenshots.ts          # 375 / 768 / 1440 px × light / dark
│   └── lh-summary.ts           # Lighthouse score table
├── src/
│   ├── assets/                 # photo (optimised at build)
│   ├── components/             # layout/, sections/, ui/, page components
│   ├── content/                # profile, experiences, skills, education, languages, projects/*.md
│   ├── content.config.ts       # Zod schemas
│   ├── i18n/                   # fr.ts (reference), en.ts, helpers
│   ├── layouts/BaseLayout.astro
│   ├── lib/                    # content access, diagrams, OG images, JSON-LD, site config
│   ├── pages/                  # /, /projets/[slug], /en/…, 404, og/*.png, robots.txt
│   └── styles/                 # tokens.css (design tokens), global.css
├── Dockerfile · docker-compose.yml · lighthouserc.json · lefthook.yml
└── CLAUDE.md                   # conventions for AI-assisted sessions
```

## Commands

Requirements: Node 24 (`.nvmrc`) and Corepack (`corepack enable`): pnpm's version comes from
`packageManager`.

| Command                                                   | Description                                                       |
| --------------------------------------------------------- | ----------------------------------------------------------------- |
| `pnpm install`                                            | Install dependencies (also installs git hooks)                    |
| `pnpm dev`                                                | Dev server on http://localhost:4321                               |
| `pnpm build`                                              | Static build to `dist/` + security headers generation             |
| `pnpm serve`                                              | Serve `dist/` with production headers on http://localhost:4322    |
| `pnpm check`                                              | format + lint + typecheck + contrast + build (what CI runs first) |
| `pnpm lint` / `pnpm typecheck`                            | ESLint (zero warnings) / `astro check`                            |
| `pnpm a11y`                                               | axe audit of every page (needs `pnpm serve`)                      |
| `pnpm lhci:mobile` / `pnpm lhci:desktop`                  | Lighthouse CI with blocking thresholds                            |
| `pnpm screenshots -- --base http://localhost:4322 / /en/` | Visual check at 3 widths × 2 themes                               |

### Docker

```bash
docker compose up --build          # http://localhost:8080
# or
docker build -t portfolio .
docker run --rm -p 8080:8080 --read-only --tmpfs /tmp --cap-drop ALL portfolio
```

Build stage: Node 24 on the native build platform (the output is platform-independent, so
multi-arch builds stay fast). Runtime: `nginxinc/nginx-unprivileged` (uid 101, port 8080), base
images pinned by digest, `HEALTHCHECK` on `/healthz`, same security headers as production.

### Helm (bonus)

The chart in `deploy/helm/portfolio` is not used for production; it shows how the same image
runs on Kubernetes with the _restricted_ Pod Security profile: non-root, read-only root
filesystem (with an in-memory `/tmp`), all capabilities dropped, `RuntimeDefault` seccomp, no
service-account token, probes on `/healthz`, requests/limits, PDB, topology spread and an
optional TLS Ingress.

```bash
helm lint --strict deploy/helm/portfolio
helm template portfolio deploy/helm/portfolio | kubeconform -strict -summary
helm install portfolio deploy/helm/portfolio \
  --set image.repository=ghcr.io/<owner>/<repo> --set image.tag=latest
kubectl port-forward svc/portfolio 8080:80
```

## CI/CD pipeline

```mermaid
flowchart LR
  subgraph PR["Every pull request and push to main"]
    Q["quality<br/>format · lint · typecheck<br/>contrast · build"]
    D["deps<br/>pnpm audit · dependency review"]
    I["iac<br/>helm lint · kubeconform<br/>trivy config"]
    K["docker<br/>build · smoke test<br/>trivy image"]
    Q --> A["site-audit<br/>Lighthouse mobile + desktop<br/>axe WCAG 2.2 AA"]
    Q --> L["links<br/>lychee"]
  end
  A & L & D --> P["deploy-preview<br/>Cloudflare Pages<br/>PR comment"]
  A & L & D & I & K --> M["deploy-production<br/>Cloudflare Pages"]
  K --> G["GHCR push<br/>amd64 + arm64<br/>SBOM + provenance"]
  classDef deploy fill:#ecfdf5,stroke:#047857,color:#04291c
  class P,M,G deploy
```

- Actions pinned to full commit SHAs; `permissions: contents: read` by default, widened per job.
- Previews only for branches of this repository (fork PRs never receive secrets).
- Production deploys and the GHCR push only happen on `main`, after every gate.

### Quality gates

| Gate                            | Threshold                                                        |
| ------------------------------- | ---------------------------------------------------------------- |
| Lighthouse (mobile and desktop) | ≥ 0.95 in all four categories, CLS ≤ 0.01                        |
| axe-core                        | 0 violation (WCAG 2.0–2.2 A/AA + best practices), light and dark |
| Links                           | 0 broken internal link or anchor; external links checked         |
| Dependencies                    | no high/critical advisory                                        |
| Image                           | no fixable high/critical CVE (Trivy)                             |
| Helm                            | `helm lint --strict`, kubeconform `-strict`                      |

Last local run (Lighthouse 13, median of 3 runs):

| Page          | Mobile (Perf · A11y · BP · SEO) | Desktop               |
| ------------- | ------------------------------- | --------------------- |
| `/`           | 100 · 100 · 100 · 100           | 100 · 100 · 100 · 100 |
| `/en/`        | 100 · 100 · 100 · 100           | 100 · 100 · 100 · 100 |
| project pages | 100 · 100 · 100 · 100           | 100 · 100 · 100 · 100 |

## Security

- **CSP**: `default-src 'none'`, scripts and styles limited to `'self'` + SHA-256 hashes,
  Trusted Types required, `frame-ancestors 'none'`, `base-uri`/`form-action 'none'`.
  The build fails if an inline `style=""` attribute appears.
- **Headers**: HSTS (2 years, preload), `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, COOP/CORP.
- **Email** never appears in clear in the HTML (reassembled client-side).
- **Supply chain**: pnpm refuses packages younger than 3 days, install scripts allow-listed,
  lockfile frozen in CI, overrides for vulnerable transitive dependencies.

## Add a project (one file)

Create `src/content/projects/<slug>.md`. The slug becomes the URL
(`/projets/<slug>/` and `/en/projects/<slug>/`); the card, both pages, the OG images and the
sitemap entries are generated. The build fails if a field or a translation is missing.

````markdown
---
order: 6 # position in the grid
title:
  fr: Titre du projet
  en: Project title
summary:
  fr: Une phrase pour la carte.
  en: One sentence for the card.
organization: Company or school
experience: geoptis # optional, id from src/content/experiences.yaml
period: { start: 2026-01, end: 2026-03 } # optional, only if known
confidential: false # true = generic wording + notice
context: { fr: …, en: … }
problem: { fr: …, en: … }
solution:
  fr: [Point 1, Point 2]
  en: [Item 1, Item 2]
result:
  fr: [Résultat]
  en: [Outcome]
stack: [Kubernetes, Helm]
---

```mermaid
flowchart TB
  a[Source] --> b[Target]
```
````

The Mermaid body is optional; it is rendered to a theme-aware inline SVG at build time.

## License

The **code** is released under the [MIT license](LICENSE). The **content** (texts in
`src/content/`, the CV, the photo) belongs to Ghassen Jrad, all rights reserved: fork the code,
replace the content.
