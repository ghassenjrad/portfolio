import { DEFAULT_LOCALE, isLocale, LOCALES, type Locale } from './config';
import { en } from './en';
import { fr, type UiDictionary } from './fr';

export * from './config';
export type { UiDictionary };

const dictionaries: Record<Locale, UiDictionary> = { fr, en };

/** UI dictionary for a locale. Access is fully typed: `t.hero.ctaContact`. */
export function useTranslations(locale: Locale): UiDictionary {
  return dictionaries[locale];
}

/** Resolve the locale of the current page from `Astro.currentLocale`. */
export function resolveLocale(current: string | undefined): Locale {
  return isLocale(current) ? current : DEFAULT_LOCALE;
}

/** The other locale (the site is bilingual). */
export function otherLocale(locale: Locale): Locale {
  return LOCALES.find((l) => l !== locale) ?? DEFAULT_LOCALE;
}

/** Localised route segments: the French site uses French URLs. */
export const ROUTES = {
  projects: { fr: 'projets', en: 'projects' },
} as const satisfies Record<string, Record<Locale, string>>;

/** Prefix a locale-agnostic path ("/", "/projets/x/") with the locale when needed. */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

export function homePath(locale: Locale, hash?: string): string {
  return `${localizePath('/', locale)}${hash === undefined ? '' : `#${hash}`}`;
}

export function projectPath(slug: string, locale: Locale): string {
  return localizePath(`/${ROUTES.projects[locale]}/${slug}/`, locale);
}
