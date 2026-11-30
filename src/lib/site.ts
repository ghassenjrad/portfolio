/**
 * Site-wide identity and links. Placeholders are marked TODO and listed in the README checklist.
 */
export const SITE = {
  author: 'Ghassen Jrad',
  jobTitle: { fr: 'Ingénieur DevOps', en: 'DevOps Engineer' },
  location: { city: 'Paris', country: 'FR' },
  linkedin: 'https://www.linkedin.com/in/ghassen-jrad-501862252',
  // TODO(placeholder): replace with the real GitHub profile once the account/repo exists.
  github: 'https://github.com/ghassen-jrad',
  // TODO(placeholder): replace with the real repository URL.
  repository: 'https://github.com/ghassen-jrad/portfolio',
  cv: '/cv-ghassen-jrad.pdf',
  /**
   * The email is never written in clear in the HTML: it is stored reversed and split, and
   * reassembled client-side (see src/components/ui/EmailLink.astro). Basic scrapers miss it.
   */
  emailParts: { user: '8374darjg', domain: 'moc.liamg' },
} as const;

/** Open Graph image size (px). */
export const OG_SIZE = { width: 1200, height: 630 } as const;
