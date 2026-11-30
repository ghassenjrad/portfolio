/**
 * Site-wide identity and links (single place to update them).
 */
export const SITE = {
  author: 'Ghassen Jrad',
  jobTitle: { fr: 'Ingénieur DevOps', en: 'DevOps Engineer' },
  location: { city: 'Paris', country: 'FR' },
  linkedin: 'https://www.linkedin.com/in/ghassen-jrad-501862252',
  github: 'https://github.com/ghassenjrad',
  repository: 'https://github.com/ghassenjrad/portfolio',
  cv: '/cv-ghassen-jrad.pdf',
  /**
   * The email is never written in clear in the HTML: it is stored reversed and split, and
   * reassembled client-side (see src/components/ui/EmailLink.astro). Basic scrapers miss it.
   */
  emailParts: { user: '8374darjg', domain: 'moc.liamg' },
} as const;

/** Open Graph image size (px). */
export const OG_SIZE = { width: 1200, height: 630 } as const;
