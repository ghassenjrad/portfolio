# syntax=docker/dockerfile:1.12
#
# Multi-stage build: Node builds the static site, unprivileged nginx serves it.
# Runtime: nginx mainline, alpine-slim variant (no njs/xslt/image modules, smaller attack surface).
# The build stage runs on the native build platform (the output is platform-independent),
# so multi-arch images (amd64/arm64) only differ by their nginx base layer.
#
#   docker build -t portfolio .
#   docker run --rm -p 8080:8080 --read-only --tmpfs /tmp portfolio

ARG NODE_IMAGE=node:24.22.3-alpine3.23@sha256:3946fb783fdce8a2812136ea694bc95c698c4f4096f3fd18568dc27a8ac389dc
ARG NGINX_IMAGE=nginxinc/nginx-unprivileged:1.31.7-alpine-slim@sha256:a8cb0f33d51fa107c96fd2bd3a71aaf564ec131e9d2bdf8700944f0ed8b170d7

# ---------------------------------------------------------------------------- build
FROM --platform=$BUILDPLATFORM ${NODE_IMAGE} AS build

ENV PNPM_HOME=/pnpm \
    CI=true \
    ASTRO_TELEMETRY_DISABLED=1
ENV PATH=$PNPM_HOME:$PATH
WORKDIR /app

# pnpm version comes from the `packageManager` field of package.json.
RUN corepack enable

# Dependencies first, for layer caching. Install scripts are skipped (git hooks are irrelevant
# here; esbuild and sharp ship prebuilt platform packages).
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --ignore-scripts

COPY . .
ARG SITE_URL=https://ghassen-jrad.pages.dev
ENV SITE_URL=$SITE_URL
RUN pnpm run build

# -------------------------------------------------------------------------- runtime
FROM ${NGINX_IMAGE} AS runtime

LABEL org.opencontainers.image.title="ghassen-jrad-portfolio" \
      org.opencontainers.image.description="Personal site and portfolio of Ghassen Jrad, DevOps engineer" \
      org.opencontainers.image.licenses="MIT"

# Base images lag behind Alpine security fixes: apply the published patches at build time
# (Trivy gates the image on fixable HIGH/CRITICAL CVEs). Needs root, dropped right after.
USER root
RUN apk upgrade --no-cache

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /app/dist /usr/share/nginx/html

# The base image already runs as the unprivileged `nginx` user (uid 101); make it explicit.
USER 101
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/healthz || exit 1
