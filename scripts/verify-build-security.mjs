// Checks a production build (dist/ or an assembled _site/) for security regressions before it
// is published:
//   * index.html carries the Content Security Policy and referrer policy from vite.config.ts;
//   * no file contains a private key;
//   * no source maps, .env files or other development files are published.
//
// Usage: node scripts/verify-build-security.mjs <dir>
// No dependencies: it runs on the plain Node from .nvmrc.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const dir = process.argv[2];
if (!dir) {
  console.error('Usage: node scripts/verify-build-security.mjs <dir>');
  process.exit(2);
}

const PRIVATE_KEY = /-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const FORBIDDEN_FILES = [/\.map$/, /(^|\/)\.env/, /\.tsx?$/, /(^|\/)\.git\//, /\.sql$/];

let failed = false;
const fail = (message) => {
  console.error(`FAIL  ${message}`);
  failed = true;
};

async function* files(root) {
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const path = join(root, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else yield path;
  }
}

for await (const path of files(dir)) {
  const name = relative(dir, path);
  if (FORBIDDEN_FILES.some((pattern) => pattern.test(name))) fail(`${name} must not be published`);
  const text = (await readFile(path)).toString('latin1');
  if (PRIVATE_KEY.test(text)) fail(`${name} contains what looks like a private key`);
}

const index = await readFile(join(dir, 'index.html'), 'utf8');
const decode = (value) =>
  value
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');
const rawCsp = /<meta http-equiv="Content-Security-Policy" content="([^"]+)"/.exec(index)?.[1];
const csp = rawCsp === undefined ? undefined : decode(rawCsp);
if (!csp) fail('index.html has no Content-Security-Policy meta tag');
else {
  for (const directive of ["default-src 'self'", "script-src 'self'", "object-src 'none'"]) {
    if (!csp.includes(directive)) fail(`the Content Security Policy lacks ${directive}`);
  }
  if (/unsafe-inline|unsafe-eval|\*/.test(csp.replace(/https:\/\/[^\s;]+/g, ''))) {
    fail('the Content Security Policy allows unsafe-inline, unsafe-eval or a wildcard');
  }
  // The policy must be the first thing in <head>, before any script or stylesheet.
  if (index.indexOf('Content-Security-Policy') > index.search(/<script|<link/)) {
    fail('the Content Security Policy comes after a script or stylesheet');
  }
}
if (!/<meta name="referrer" content="no-referrer"/.test(index)) {
  fail('index.html has no referrer policy');
}

if (failed) process.exit(1);
console.log(`OK    ${dir}: security policy present, no private keys or development files found`);
