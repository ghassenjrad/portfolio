export const LOCALES = ['fr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'fr';

/** BCP 47 tags used for `lang`, `hreflang` and Open Graph. */
export const LOCALE_META: Record<Locale, { label: string; htmlLang: string; ogLocale: string }> = {
  fr: { label: 'Français', htmlLang: 'fr-FR', ogLocale: 'fr_FR' },
  en: { label: 'English', htmlLang: 'en', ogLocale: 'en_US' },
};

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (LOCALES as readonly string[]).includes(value);
}
