import { LOCALES, type Locale } from '@/i18n/config';

export const OPEN_GRAPH_TYPE = {
  WEBSITE: 'website',
  BOOK: 'book',
} as const;

export const TWITTER_CARD = {
  SUMMARY_LARGE_IMAGE: 'summary_large_image',
} as const;

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_ES',
};

export function openGraphLocale(locale: Locale): string {
  return OPEN_GRAPH_LOCALES[locale];
}

export function alternateOpenGraphLocales(locale: Locale): string[] {
  return LOCALES.filter((code) => code !== locale).map(openGraphLocale);
}
