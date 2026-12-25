import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'out');

const EXPECTED_ROUTES = [
  'index.html',
  'th/index.html',
  'about-us/index.html',
  'technologies/index.html',
  'activities/index.html',
  'stiswb-conference/index.html',
  'stiswb-conference/high-school-stiswb/index.html',
  'stiswb-conference/proceedings/index.html',
  'stiswb-conference/statistics/index.html',
  'stiswb-conference/awards-for-hs-stiswb/index.html',
  'stiswb-conference/registration/index.html',
  'stem-city-boardgame/index.html',
  'assca2026/index.html',
  'membership/index.html',
  'sakura-program/index.html',
  'contact-us/index.html',
  'archive/stiswb-2026/index.html',
  'archive/stiswb-2025/registration/index.html',
  'archive/stiswb-2025/conference-program/index.html',
  'sitemap/index.html',
  '_redirects',
  'favicon.png',
  'og-image.png',
  'robots.txt',
  'sitemap.xml',
];

const FORBIDDEN_PATTERNS = [
  { label: 'Google Sites hotlink (lh3)', regex: /lh3\.googleusercontent\.com/i },
  { label: 'Google Sites hotlink (lh7)', regex: /lh7-us\.googleusercontent\.com/i },
  { label: 'Dead heatpipethailand.com link', regex: /heatpipethailand\.com/i },
  { label: 'Broken EasyChair my2 link', regex: /easychair\.org\/my2\/conference\?conf=hsstiswb2026/i },
  { label: 'Typo: Lastest News', regex: /Lastest News/i },
  { label: 'Typo: Conferenc Flyer', regex: /Conferenc Flyer/i },
  { label: 'Typo: Template downoad', regex: /Template downoad/i },
  { label: 'Typo: STSIWB IV', regex: /STSIWB IV/i },
  { label: 'Duplicate/typo committee member Thanad Katpraidt', regex: /Thanad Katpraidt/i },
  { label: 'Removed phrase: non-profit', regex: /non-?profit/i },
  { label: 'Removed phrase: ไม่แสวงหากำไร', regex: /ไม่แสวงหา/ },
];

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

if (!fs.existsSync(OUT_DIR)) {
  console.error('ERROR: out/ directory does not exist. Run npm run build first.');
  process.exit(1);
}

let errors = 0;

// 1. Check expected routes & static files
for (const rel of EXPECTED_ROUTES) {
  const full = path.join(OUT_DIR, rel);
  if (!fs.existsSync(full)) {
    console.error(`[MISSING ROUTE/FILE] ${rel}`);
    errors++;
  }
}

// 2. Scan all HTML & JS files for forbidden patterns and /images/... references
const allFiles = walk(OUT_DIR);
const textFiles = allFiles.filter((f) => /\.(html|js|css|json)$/i.test(f));
const referencedImages = new Set();

for (const file of textFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative(OUT_DIR, file);

  for (const { label, regex } of FORBIDDEN_PATTERNS) {
    if (regex.test(content)) {
      console.error(`[FORBIDDEN PATTERN] ${label} found in ${rel}`);
      errors++;
    }
  }

  for (const match of content.matchAll(/\/images\/[a-zA-Z0-9._-]+\.(?:webp|png|jpg|jpeg|svg)/g)) {
    referencedImages.add(match[0]);
  }
}

// 3. Verify every referenced /images/... file exists physically in out/images/
let missingImages = 0;
for (const imgPath of referencedImages) {
  const full = path.join(OUT_DIR, imgPath.replace(/^\//, ''));
  if (!fs.existsSync(full)) {
    console.error(`[MISSING IMAGE] ${imgPath}`);
    missingImages++;
    errors++;
  }
}

const outImageFiles = fs.readdirSync(path.join(OUT_DIR, 'images'));
const totalBytes = allFiles.reduce((sum, f) => sum + fs.statSync(f).size, 0);

console.log('=== STATIC EXPORT VERIFICATION SUMMARY ===');
console.log(`Expected routes/files checked: ${EXPECTED_ROUTES.length}`);
console.log(`Unique /images/* referenced in build: ${referencedImages.size} (missing: ${missingImages})`);
console.log(`Total image files in out/images/: ${outImageFiles.length}`);
console.log(`Total static export size: ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
console.log(`Errors found: ${errors}`);

if (errors > 0) {
  process.exit(1);
}
console.log('ALL CHECKS PASSED!');
