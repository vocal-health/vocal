import { defineConfig } from 'astro/config';
import { defaultLocale, localeCodes } from './src/i18n/locales.mjs';

// Static output only. One folder per language under src/content/<code>/.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  // Put CSS in files, not inline, so a strict Content-Security-Policy can be used.
  build: { inlineStylesheets: 'never' },
  redirects: { '/': `/${defaultLocale}/` },
  i18n: {
    locales: localeCodes,
    defaultLocale,
    routing: { prefixDefaultLocale: true },
  },
});
