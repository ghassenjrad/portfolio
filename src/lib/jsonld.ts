import type { Locale } from '@/i18n';

import { getEducation, getSkills } from './content';
import { SITE } from './site';

/** schema.org `Person` for the home page. The email is deliberately left out (anti-scraping). */
export async function personJsonLd(locale: Locale, site: URL): Promise<Record<string, unknown>> {
  const [schools, skills] = await Promise.all([getEducation(), getSkills()]);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.author,
    jobTitle: SITE.jobTitle[locale],
    url: site.href,
    image: new URL(`/og/${locale}.png`, site).href,
    sameAs: [SITE.linkedin, SITE.github],
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.location.city,
      addressCountry: SITE.location.country,
    },
    alumniOf: schools.map(({ data }) => ({ '@type': 'CollegeOrUniversity', name: data.school })),
    knowsLanguage: ['fr', 'en', 'ar'],
    knowsAbout: skills.flatMap(({ data }) => data.items),
  };
}
