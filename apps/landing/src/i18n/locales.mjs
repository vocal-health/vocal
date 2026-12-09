// One entry per language. To add a language: add it here, add src/i18n/<code>.json,
// and add pages under src/content/<code>/.
export const locales = {
  en: { label: 'English', htmlLang: 'en', dir: 'ltr' },
};

export const localeCodes = Object.keys(locales);
export const defaultLocale = 'en';
