/**
 * Single source of truth for HTTP security headers.
 * Consumed by scripts/postbuild.ts (Cloudflare `_headers` + nginx snippet) and scripts/serve.ts.
 */

export interface CspSources {
  scriptHashes: readonly string[];
  styleHashes: readonly string[];
}

export function contentSecurityPolicy({ scriptHashes, styleHashes }: CspSources): string {
  const quote = (hash: string): string => `'${hash}'`;
  const directives: Record<string, string[]> = {
    'default-src': ["'none'"],
    'script-src': ["'self'", ...scriptHashes.map(quote)],
    'style-src': ["'self'", ...styleHashes.map(quote)],
    'img-src': ["'self'"],
    'font-src': ["'self'"],
    'connect-src': ["'self'"],
    'manifest-src': ["'self'"],
    'base-uri': ["'none'"],
    'form-action': ["'none'"],
    'frame-ancestors': ["'none'"],
    'object-src': ["'none'"],
    'require-trusted-types-for': ["'script'"],
    'upgrade-insecure-requests': [],
  };
  return Object.entries(directives)
    .map(([name, values]) => [name, ...values].join(' '))
    .join('; ');
}

/** Headers applied to every response. */
export function securityHeaders(csp: string): Record<string, string> {
  return {
    'Content-Security-Policy': csp,
    'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy':
      'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Resource-Policy': 'same-origin',
  };
}

/** Fingerprinted build assets never change: cache them forever. */
export const IMMUTABLE_CACHE = 'public, max-age=31536000, immutable';
