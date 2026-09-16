import en from '../i18n/en.json' with { type: 'json' };
import es from '../i18n/es.json' with { type: 'json' };

export const locales = {
  en,
  es,
} as const;

export type Locale = keyof typeof locales;

export function getTranslations(locale: string = 'en') {
  return (locales[locale as Locale] || locales.en) as typeof en;
}

export function detectLocale(headers?: Headers): Locale {
  if (!headers) return 'es'; // default to Spanish for your church
  
  const acceptLang = headers.get('accept-language') || '';
  if (acceptLang.includes('es')) return 'es';
  return 'en';
}
