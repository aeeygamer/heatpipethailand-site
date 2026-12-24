#!/usr/bin/env node
/**
 * Automated verification for heatpipethailand-site build output.
 * Checks required files, HTML balance, bilingual pairs, internal links, logo rules, and _redirects integrity.
 */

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
  'about/index.html',
  'labs/index.html',
  'programs/index.html',
  'stiswb-conference/proceedings/index.html',
  'membership/index.html',
  'contact/index.html',
  'assets/styles.css',
  'assets/app.js',
  'assets/hpa-logo.png',
  'assets/favicon.png',
  '_redirects',
  'sitemap.xml',
  'robots.txt'
];

for (const rel of requiredFiles) {
  const full = path.join(DIST, rel);
  if (!fs.existsSync(full)) {
    fail(`Missing required output file: dist/${rel}`);
  }
}
if (errors === 0) pass(`All ${requiredFiles.length} required files exist in dist/`);

// Check HTML pages for structure, bilingual balance, internal link validity
const htmlFiles = requiredFiles.filter((f) => f.endsWith('.html'));
for (const rel of htmlFiles) {
  const html = fs.readFileSync(path.join(DIST, rel), 'utf8');

  if (!html.includes('data-lang="en"') || !html.includes('data-set-lang="th"')) {
    fail(`${rel}: Missing bilingual switcher attributes`);
  }

  const enSpans = (html.match(/data-lang-text="en"/g) || []).length;
  const thSpans = (html.match(/data-lang-text="th"/g) || []).length;
  if (enSpans !== thSpans || enSpans === 0) {
    fail(`${rel}: Unbalanced bilingual spans (en=${enSpans}, th=${thSpans})`);
  }

  for (const tag of ['main', 'header', 'footer', 'section']) {
    const opens = (html.match(new RegExp(`<${tag}\\b`, 'g')) || []).length;
    const closes = (html.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (opens !== closes) {
      fail(`${rel}: Unbalanced <${tag}> tags (open=${opens}, close=${closes})`);
    }
  }

  // Verify local hrefs resolve to built files
  const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)/g)];
  for (const m of hrefMatches) {
    const target = m[1];
    let candidate = path.join(DIST, target);
    if (target.endsWith('/')) {
      candidate = path.join(DIST, target, 'index.html');
    }
    if (!fs.existsSync(candidate)) {
      fail(`${rel}: Broken internal link "${target}"`);
    }
  }
}
pass(`Checked ${htmlFiles.length} HTML pages for tag balance, EN/TH parity, and internal link integrity`);

// Verify CSS logo protection (never squish logos on mobile)
const css = fs.readFileSync(path.join(DIST, 'assets/styles.css'), 'utf8');
if (!css.includes('flex: none;') || !css.includes('object-fit: contain;')) {
  fail('styles.css: Missing flex: none / object-fit: contain logo aspect-ratio protection');
} else {
  pass('Logo aspect-ratio protection verified in styles.css');
}

// Verify _redirects targets exist
const redirects = fs.readFileSync(path.join(DIST, '_redirects'), 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'));

for (const line of redirects) {
  const parts = line.split(/\s+/);
  if (parts.length !== 3) {
    fail(`_redirects malformed line: ${line}`);
    continue;
  }
  const destClean = parts[1].split('#')[0];
  const destFile = destClean.endsWith('/') ? path.join(DIST, destClean, 'index.html') : path.join(DIST, destClean);
  if (!fs.existsSync(destFile)) {
    fail(`_redirects target does not exist: ${parts[1]}`);
  }
}
pass(`Verified ${redirects.length} legacy URL redirects`);

if (errors > 0) {
  console.error(`\nVerification FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('\nRESULT: all checks passed');
