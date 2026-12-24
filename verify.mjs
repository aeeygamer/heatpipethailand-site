#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, 'dist');
let errors = 0;

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  errors++;
}

function pass(msg) {
  console.log(`PASS: ${msg}`);
}

const requiredFiles = [
  'index.html',
  'about-us/index.html',
  'stiswb-conference/index.html',
  'stiswb-conference/proceedings/index.html',
  'stiswb-conference/statistics/index.html',
  'stiswb-conference/awards-for-hs-stiswb/index.html',
  'assca2026/index.html',
  'stem-city-boardgame/index.html',
  'membership/index.html',
  'contact-us/index.html',
  'assets/styles.css',
  'assets/app.js',
  'assets/hpa-logo.png',
  'assets/favicon.png',
  '_redirects',
  'sitemap.xml',
  'robots.txt'
];

for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(DIST, rel))) fail(`Missing output: dist/${rel}`);
}
if (errors === 0) pass(`All ${requiredFiles.length} required files exist in dist/`);

const htmlFiles = requiredFiles.filter((f) => f.endsWith('.html'));
for (const rel of htmlFiles) {
  const html = fs.readFileSync(path.join(DIST, rel), 'utf8');
  const enSpans = (html.match(/data-lang-text="en"/g) || []).length;
  const thSpans = (html.match(/data-lang-text="th"/g) || []).length;
  if (enSpans !== thSpans || enSpans === 0) fail(`${rel}: Unbalanced EN/TH spans (${enSpans}/${thSpans})`);

  for (const tag of ['main', 'header', 'footer', 'section']) {
    const opens = (html.match(new RegExp(`<${tag}\\b`, 'g')) || []).length;
    const closes = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (opens !== closes) fail(`${rel}: Unbalanced <${tag}> (${opens}/${closes})`);
  }

  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = m[1];
    const candidate = target.endsWith('/') ? path.join(DIST, target, 'index.html') : path.join(DIST, target);
    if (!fs.existsSync(candidate)) fail(`${rel}: Broken internal link "${target}"`);
  }
}
pass(`Checked ${htmlFiles.length} HTML pages for tag balance, EN/TH parity, and internal links`);

const procHtml = fs.readFileSync(path.join(DIST, 'stiswb-conference/proceedings/index.html'), 'utf8');
const driveCount = (procHtml.match(/https:\/\/drive\.google\.com\/file\/d\//g) || []).length;
if (driveCount < 15) fail(`Expected >= 15 real Proceedings Drive links, found ${driveCount}`);
else pass(`Verified ${driveCount} real Proceedings Google Drive links`);

const redirects = fs.readFileSync(path.join(DIST, '_redirects'), 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'));
for (const line of redirects) {
  const parts = line.split(/\s+/);
  const destClean = parts[1].split('#')[0];
  const destFile = destClean.endsWith('/') ? path.join(DIST, destClean, 'index.html') : path.join(DIST, destClean);
  if (!fs.existsSync(destFile)) fail(`_redirects target missing: ${parts[1]}`);
}
pass(`Verified ${redirects.length} legacy URL redirects`);

if (errors > 0) process.exit(1);
console.log('\nRESULT: all checks passed');
