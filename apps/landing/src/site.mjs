// Values that must not be committed (personal details, endpoints) come from the
// environment at build time. See .env.example.
//
// Normal build: a missing value shows a visible "[to be added: ...]" marker.
// Release build (PUBLIC_RELEASE=true): a missing value stops the build.
const env = process.env;

export const release = env.PUBLIC_RELEASE === 'true';

const values = {
  contact_email: { value: env.PUBLIC_CONTACT_EMAIL, label: 'contact email' },
  imprint_street: { value: env.PUBLIC_IMPRINT_STREET, label: 'street and number' },
  imprint_postcode_town: { value: env.PUBLIC_IMPRINT_POSTCODE_TOWN, label: 'postcode and town' },
  hosting_provider: { value: env.PUBLIC_HOSTING_PROVIDER, label: 'hosting provider' },
  supervisory_authority: { value: env.PUBLIC_SUPERVISORY_AUTHORITY, label: 'supervisory authority' },
  github_url: {
    value: env.PUBLIC_GITHUB_URL || 'https://github.com/vocal-health/vocal',
    label: 'GitHub address',
  },
};

export function siteValue(key, { url = false } = {}) {
  const item = values[key];
  if (!item) throw new Error(`Unknown site value: {{${key}}}`);
  if (item.value) return item.value;
  if (release) {
    throw new Error(`Release build needs a value for ${key} (see .env.example)`);
  }
  if (url) return key === 'contact_email' ? 'placeholder@placeholder.invalid' : 'https://placeholder.invalid/';
  return `[to be added: ${item.label}]`;
}

// Address of the sign-up endpoint. Empty until the backend exists.
export const interestEndpoint = env.PUBLIC_INTEREST_ENDPOINT ?? '';
if (release && !interestEndpoint) {
  throw new Error('Release build needs PUBLIC_INTEREST_ENDPOINT (see .env.example)');
}

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Fills {{token}} in rendered Markdown HTML. Done when each page is built (not when the
// Markdown is converted) because Astro caches converted Markdown between builds.
// Inside a link address a token appears URL-encoded, as %7B%7Btoken%7D%7D.
export function fillTokens(html) {
  return html.replace(/(\{\{|%7B%7B)([a-z_]+)(?:\}\}|%7D%7D)/gi, (_, open, key) =>
    escapeHtml(siteValue(key, { url: open !== '{{' })),
  );
}
