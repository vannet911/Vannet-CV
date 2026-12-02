#!/usr/bin/env node
/**
 * Static smoke test for the CV site.
 *
 *   node tests/smoke.mjs
 *
 * Checks, without a browser:
 *   1. every local href/src/url() referenced from HTML and CSS resolves
 *   2. every JS file parses as a valid ES module
 *   3. every data-i18n key in index.html exists in both dictionaries
 *   4. no leftover references to the pre-restructure files
 */

import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

let failures = 0;
let checks = 0;

const ok = (msg) => {
  checks++;
  console.log(`  \x1b[32m✓\x1b[0m ${msg}`);
};

const fail = (msg) => {
  checks++;
  failures++;
  console.log(`  \x1b[31m✗\x1b[0m ${msg}`);
};

const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

/* ---------------------------------------------------------------- 1. paths */
console.log('\nResolving local references');

const htmlFiles = ['index.html', '404.html'].filter((f) => existsSync(join(ROOT, f)));

const isLocal = (u) =>
  u && !/^(https?:|mailto:|tel:|data:|#|\/\/)/i.test(u) && !u.startsWith('#');

for (const file of htmlFiles) {
  const src = read(file);
  const refs = new Set();

  for (const m of src.matchAll(/(?:href|src)="([^"]+)"/g)) {
    // strip the query string, then any #hash — "/#contact" must not become "#contact"
    const u = m[1].split('?')[0].split('#')[0];
    if (u && isLocal(u)) refs.add(u.replace(/^\//, ''));
  }

  if (refs.size === 0) {
    fail(`${file}: no local references found`);
    continue;
  }

  let bad = 0;
  for (const ref of refs) {
    if (!existsSync(join(ROOT, ref))) {
      fail(`${file} → ${ref} (missing)`);
      bad++;
    }
  }
  if (!bad) ok(`${file}: all ${refs.size} local references resolve`);
}

// css url() references
const cssFiles = [];
const collectCss = (rel) => {
  const abs = join(ROOT, rel);
  if (!existsSync(abs)) return;
  const src = read(rel);
  cssFiles.push(rel);
  for (const m of src.matchAll(/@import\s+url\(["']?([^"')]+)["']?\)/g)) {
    const target = resolve(dirname(abs), m[1]);
    const relTarget = target.replace(ROOT + '/', '');
    if (!existsSync(target)) {
      fail(`${rel} → @import ${m[1]} (missing)`);
    } else {
      collectCss(relTarget);
    }
  }
};
collectCss('css/main.css');
ok(`css/main.css: ${cssFiles.length} stylesheet(s) resolve through @import`);

/* ------------------------------------------------------------------ 2. JS */
console.log('\nParsing JavaScript');

const jsFiles = [
  'js/main.js',
  'js/config/config.js',
  'js/services/api.js',
  'js/utils/helpers.js',
  'js/utils/validators.js',
  'js/modules/i18n.js',
  'js/modules/theme.js',
  'js/modules/reveals.js',
  'js/modules/navigation.js',
  'js/modules/counters.js',
  'js/modules/typed-headline.js',
  'js/modules/motion.js',
  'js/modules/experience.js',
  'js/pages/home.js',
  'js/pages/contact.js',
];

for (const f of jsFiles) {
  if (!existsSync(join(ROOT, f))) {
    fail(`${f} (missing)`);
    continue;
  }
}

// real syntax validation: import each module as source text through the parser

let jsFailures = 0;
for (const f of jsFiles) {
  if (!existsSync(join(ROOT, f))) continue;
  try {
    // --input-type=module parses ES module syntax without executing the DOM code
    execFileSync(process.execPath, ['--input-type=module', '--check'], {
      input: read(f),
      stdio: ['pipe', 'pipe', 'pipe'],
    });
  } catch (e) {
    fail(`${f}: ${(e.stderr || e.message).toString().split('\n')[0]}`);
    jsFailures++;
  }
}
if (!jsFailures) ok(`all ${jsFiles.length} JS files parse as valid ES modules`);

/* ------------------------------------------------------------- 3. i18n keys */
console.log('\nChecking translation coverage');

const html = read('index.html');
const i18nSrc = read('js/modules/i18n.js');

const usedKeys = new Set();
for (const m of html.matchAll(/data-i18n(?:-aria|-title|-alt)?="([^"]+)"/g)) {
  usedKeys.add(m[1]);
}

// split the dictionary into en / km halves by the km: marker
const kmIndex = i18nSrc.indexOf('km: {');
const enHalf = i18nSrc.slice(0, kmIndex);
const kmHalf = i18nSrc.slice(kmIndex);

const missingEn = [];
const missingKm = [];
for (const key of usedKeys) {
  const needle = `'${key}'`;
  if (!enHalf.includes(needle)) missingEn.push(key);
  if (!kmHalf.includes(needle)) missingKm.push(key);
}

if (missingEn.length) fail(`missing in en: ${missingEn.join(', ')}`);
else ok(`all ${usedKeys.size} data-i18n keys present in "en"`);

if (missingKm.length) fail(`missing in km: ${missingKm.join(', ')}`);
else ok(`all ${usedKeys.size} data-i18n keys present in "km"`);

/* --------------------------------------------------- 4. stale references */
console.log('\nChecking for stale references');

for (const stale of ['script.js', 'style.css']) {
  const hits = [];
  for (const f of ['index.html', '404.html']) {
    if (existsSync(join(ROOT, f)) && read(f).includes(stale)) hits.push(f);
  }
  if (hits.length) fail(`"${stale}" still referenced in ${hits.join(', ')}`);
  else ok(`no references to removed "${stale}"`);
}

/* --------------------------------------------------------------- summary */
console.log('');
if (failures === 0) {
  console.log(`\x1b[32mAll ${checks} checks passed.\x1b[0m\n`);
  process.exit(0);
} else {
  console.log(`\x1b[31m${failures} of ${checks} checks failed.\x1b[0m\n`);
  process.exit(1);
}
