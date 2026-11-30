import type { Locale } from '@/i18n';

export interface Period {
  start: string;
  end: string;
}

const MONTH_FORMAT: Record<Locale, Intl.DateTimeFormat> = {
  fr: new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  en: new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
};

/** "2025-10" → "octobre 2025" / "October 2025". */
export function formatMonth(yearMonth: string, locale: Locale): string {
  return MONTH_FORMAT[locale].format(new Date(`${yearMonth}-01T00:00:00Z`));
}

/** Human-readable range for assistive technologies: "octobre 2025 – septembre 2026". */
export function formatPeriodLong(period: Period, locale: Locale): string {
  return `${formatMonth(period.start, locale)} – ${formatMonth(period.end, locale)}`;
}
