# apps/landing

Static landing page for VOCAL, built with [Astro](https://astro.build) (static output, no server). English first; other languages are added as folders.

Rules (D26, D36): no backend, database, cookies, analytics or third-party scripts; no personal data stored here. The volunteer form posts to the sign-up address given at build time. Lovable is not used for this page.

## Run it

Use the Node version in `.nvmrc` (`nvm use` in the repository root). Then, in this folder:

```
npm ci            # install exactly what package-lock.json says
npm run dev       # local preview at http://localhost:4321/
npm run build     # writes the site to dist/
npm run verify    # checks dist/ against the rules below
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/<code>/*.md` | Page text. One folder per language. Front matter sets title, menu place (`main`, `footer`, `hidden`) and order. |
| `src/i18n/<code>.json` | Menu, button and form labels for one language. |
| `src/i18n/locales.mjs` | The list of languages. |
| `src/layouts`, `src/components`, `src/pages` | Layout, form and routing. No page text here. |
| `src/styles/global.css` | All styling. System fonts, light and dark. |
| `src/site.mjs` | Values that come from the environment (see below). |
| `scripts/verify-build.mjs` | Post-build check. |

To add a language: add it to `src/i18n/locales.mjs`, add `src/i18n/<code>.json`, register it in `src/i18n/index.ts`, and add `src/content/<code>/` with the same page file names. A language is published only after a native speaker has checked its text.

## Values that are not in git

Personal details and the sign-up address are read from environment variables at build time. Names are in `.env.example` (repository root). In page text they appear as `{{contact_email}}`, `{{imprint_street}}`, `{{imprint_postcode_town}}`, `{{hosting_provider}}`, `{{supervisory_authority}}` and `{{github_url}}`.

- A normal build shows `[to be added: ...]` where a value is missing, and the form is switched off.
- A release build (`PUBLIC_RELEASE=true`) stops with an error if any value or `PUBLIC_INTEREST_ENDPOINT` is missing. Never publish a build that contains `[to be added`.

## What `npm run verify` checks

Every page has a language, a title, a main area and exactly one `h1`; no page loads a script, an outside file or uses inline styles; a release build has no placeholders. It is not an accessibility audit. The target is WCAG 2.2 AA (Proposed, D62); a manual check with a keyboard and a screen reader is still needed before launch.

## Hosting notes

Serve `dist/` as plain files. Suggested headers: `Content-Security-Policy: default-src 'none'; style-src 'self'; img-src data:; form-action <sign-up address>; base-uri 'none'; frame-ancestors 'none'`, plus `X-Content-Type-Options: nosniff` and `Referrer-Policy: no-referrer`. Check them against the built site before relying on them.
