// Sprint 4 (extended Sprint 6): post-build verification. Run with `npm run verify`
// after `npm run build`. Exits 1 on any failure so CI catches regressions.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
let failures = 0;

function requiredFile(rel) {
  const p = join(root, rel);
  if (!existsSync(p)) {
    console.error(`MISS file: ${rel}`);
    failures++;
    return null;
  }
  return readFileSync(p, 'utf8');
}

function check(file, html, needle, label) {
  if (html === null) return;
  if (html.toLowerCase().includes(needle.toLowerCase())) {
    console.log(`OK   [${file}] ${label}`);
  } else {
    console.error(`MISS [${file}] ${label} (missing: ${needle})`);
    failures++;
  }
}

function checkAbsent(file, html, needle, label) {
  if (html === null) return;
  if (!html.includes(needle)) {
    console.log(`OK   [${file}] ${label}`);
  } else {
    console.error(`MISS [${file}] ${label} (found banned: ${needle})`);
    failures++;
  }
}

function checkCount(file, html, needle, expected, label) {
  if (html === null) return;
  const n = html.split(needle).length - 1;
  if (n === expected) {
    console.log(`OK   [${file}] ${label} (${n})`);
  } else {
    console.error(`MISS [${file}] ${label} (found ${n}, want ${expected})`);
    failures++;
  }
}

const pages = {
  'index.html': 'es',
  'en/index.html': 'en',
};

// Links/content that must survive on every locale (parity with Church Center home).
const sharedLinks = [
  'facebook.com/p/Iglesia-La-Puerta-Abierta',
  'drive.google.com/drive/folders/1MdtNbvR_q59ww58p2kUzqrWbJvUCx_tY',
  'people/forms/999274',
  'people/forms/680663',
  'people/forms/597514',
  'people/forms/597506',
  'youtube.com/@IglesiaLaPuertaAbierta',
  '280 N Mirage',
  'planning.center',
];

const seoTags = ['rel="canonical"', 'og:title', 'hreflang="es"', 'hreflang="en"', '#main-content'];

for (const [file, lang] of Object.entries(pages)) {
  const html = requiredFile(file);
  check(file, html, `lang="${lang}"`, `lang attribute`);
  checkCount(file, html, '<h1', 1, 'exactly one h1');
  checkCount(file, html, '<h4', 0, 'no h4 (hierarchy h1-h3)');
  for (const link of sharedLinks) check(file, html, link, link);
  for (const tag of seoTags) check(file, html, tag, tag);
  for (const e of ['📍', '📞', '▶', '✝', '👋', '🙏', '📸', '🗺']) {
    checkAbsent(file, html, e, `no emoji ${e}`);
  }
}

// Verse collection must render (the reference must be present per locale).
const es = requiredFile('index.html');
const en = requiredFile('en/index.html');
check('index.html', es, 'Jeremías 29:11', 'ES verse reference');
check('en/index.html', en, 'Jeremiah 29:11', 'EN verse reference');

// Ministries section (per locale).
const ministriesEs = ['Nuestros Ministerios', 'Alabanza', 'Niños', 'Jóvenes', 'Únete a un ministerio'];
const ministriesEn = ['Our Ministries', 'Worship', 'Kids', 'Youth', 'Join a ministry'];
for (const needle of ministriesEs) check('index.html', es, needle, `ES ministries: ${needle}`);
for (const needle of ministriesEn) check('en/index.html', en, needle, `EN ministries: ${needle}`);

// 404 + SEO static files.
const notFound = requiredFile('404.html');
check('404.html', notFound, 'Page not found', 'bilingual 404 copy');
for (const f of ['robots.txt', 'sitemap.xml']) {
  const content = requiredFile(f);
  if (content) console.log(`OK   ${f} present (${content.length} bytes)`);
}

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log('\nAll verification checks passed.');
