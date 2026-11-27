#!/usr/bin/env node
/* Lists every English string on the site's pages that the Spanish catalog
   (site/js/i18n/es.js) does not translate yet, and catalog entries no page
   uses any more. Mirrors the runtime in site/js/i18n.js: text nodes plus
   aria-label, aria-roledescription, placeholder, title, alt, the <title>
   and the meta description, whitespace collapsed.
   Usage: node tools/i18n-check.mjs [--json]   (exit 1 when strings are missing) */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const site = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(site, 'js/i18n/es.js'), 'utf8'), ctx);
const es = ctx.window.I18N?.es || {};

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', middot: '·', hellip: '…', copy: '©', rarr: '→', larr: '←' };
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : (ENT[e] ?? m));
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const RULES = [/^(\d+) of (\d+)$/];
const isEmail = (k) => /^[\w.+-]+@[\w.-]+$/.test(k);
const worth = (k) => /[A-Za-z]{2}/.test(k) && !RULES.some((r) => r.test(k));

const found = new Map(); // key -> pages
const add = (k, page) => { k = norm(decode(k)); if (!k || !worth(k)) return; if (!found.has(k)) found.set(k, new Set()); found.get(k).add(page); };

for (const page of readdirSync(site).filter((f) => f.endsWith('.html'))) {
  let html = readFileSync(join(site, page), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const title = html.match(/<title>([\s\S]*?)<\/title>/); if (title) add(title[1], page);
  const desc = html.match(/<meta name="description" content="([^"]*)"/); if (desc) add(desc[1], page);
  html = html.slice(html.indexOf('<body'))
    .replace(/<(script|style|noscript|code|pre|template)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<([a-z0-9]+)\b[^>]*\btranslate="no"[^>]*>[\s\S]*?<\/\1>/gi, '');
  for (const m of html.matchAll(/<[a-z][^>]*>/gi)) for (const a of m[0].matchAll(/\s(aria-label|aria-roledescription|placeholder|title|alt)="([^"]*)"/g)) add(a[2], page);
  for (const m of html.replace(/<[^>]*>/g, '\u0000').split('\u0000')) add(m, page);
}

// Addresses stay as they are unless the catalog maps them (a placeholder like name@company.com)
const missing = [...found.keys()].filter((k) => !isEmail(k) && !Object.prototype.hasOwnProperty.call(es, k));
const unused = Object.keys(es).filter((k) => !found.has(k) && !(ctx.window.I18N.runtime || []).includes(k));
if (process.argv.includes('--json')) { console.log(JSON.stringify(missing, null, 1)); process.exit(missing.length ? 1 : 0); }
console.log(`${found.size} strings on ${readdirSync(site).filter((f) => f.endsWith('.html')).length} pages · ${missing.length} missing · ${unused.length} unused`);
missing.forEach((k) => console.log('  missing:', JSON.stringify(k), '←', [...found.get(k)].join(', ')));
unused.forEach((k) => console.log('  unused: ', JSON.stringify(k)));
process.exit(missing.length ? 1 : 0);
