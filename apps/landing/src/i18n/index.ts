import en from './en.json';
import { defaultLocale } from './locales.mjs';

// Add one import per language. A language with no file falls back to the default.
const ui: Record<string, typeof en> = { en };

export function useUi(locale: string) {
  return ui[locale] ?? ui[defaultLocale];
}
