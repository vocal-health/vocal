// Checks the built site in dist/ against the project rules. Run after `npm run build`.
// Fails (exit 1) if a page has no language, title, main area or single h1,
// if any page loads a script or an outside resource, or if a release build has
// leftover "[to be added: ...]" markers.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const release = process.env.PUBLIC_RELEASE === 'true';
const problems = [];

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return path.endsWith('.html') ? [path] : [];
  });
}

const files = htmlFiles(root);
if (files.length === 0) problems.push('No HTML files in dist/. Did the build run?');

for (const file of files) {
  const name = file.slice(root.length);
  const html = readFileSync(file, 'utf8');
  const redirect = /http-equiv="refresh"/i.test(html);
  if (!redirect) {
    if (!/<html[^>]*\slang="[a-z-]+"/i.test(html)) problems.push(`${name}: no lang attribute`);
    if (!/<title>[^<]+<\/title>/i.test(html)) problems.push(`${name}: no title`);
    if (!/<main[\s>]/i.test(html)) problems.push(`${name}: no main area`);
    const h1 = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1 !== 1) problems.push(`${name}: ${h1} h1 elements (need exactly 1)`);
  }
  if (/<script[\s>]/i.test(html)) problems.push(`${name}: contains a script`);
  if (/<(img|link|iframe|source|video|audio)[^>]+(src|href)="https?:\/\//i.test(html)) {
    problems.push(`${name}: loads an outside resource`);
  }
  if (/\sstyle="/i.test(html)) problems.push(`${name}: inline style attribute`);
  if (release && /\[to be added:/i.test(html)) problems.push(`${name}: placeholder left in a release build`);
}

if (problems.length) {
  console.error('Verify failed:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`ok: ${files.length} pages checked`);
