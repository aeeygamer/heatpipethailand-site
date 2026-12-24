#!/usr/bin/env node
/**
 * Zero-dependency static site generator for Heat Pipe and Heat System Association (HPA), Thailand.
 * Reads data/*.json, renders bilingual (EN/TH) pages into dist/, copies assets/, and writes _redirects, sitemap.xml, robots.txt.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(ROOT, 'data');
const ASSETS_DIR = path.join(ROOT, 'assets');
const DIST_DIR = path.join(ROOT, 'dist');

const siteData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'site.json'), 'utf8'));
const committeeData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'committee.json'), 'utf8'));
const programsData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'programs.json'), 'utf8'));
const proceedingsData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'proceedings.json'), 'utf8'));

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function bi(en, th) {
  return `<span data-lang-text="en">${esc(en)}</span><span data-lang-text="th">${esc(th)}</span>`;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function renderHeatPipeSchematicSvg() {
  return `
<svg class="schematic-svg" viewBox="0 0 520 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two-phase heat pipe thermal transfer schematic">
  <defs>
    <linearGradient id="hpWall" x1="40" y1="0" x2="480" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#e07a2f"/>
      <stop offset="50%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#22d3ee"/>
    </linearGradient>
    <linearGradient id="vaporCore" x1="65" y1="0" x2="455" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#c85a17" stop-opacity="0.30"/>
      <stop offset="50%" stop-color="#1e3a5f" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.30"/>
    </linearGradient>
  </defs>

  <!-- Technical dimension frame -->
  <line x1="44" y1="22" x2="188" y2="22" stroke="#fb923c" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="116" y="15" text-anchor="middle" fill="#fb923c" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">EVAPORATOR · Q_IN</text>

  <line x1="196" y1="22" x2="324" y2="22" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="260" y="15" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">ADIABATIC</text>

  <line x1="332" y1="22" x2="476" y2="22" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="404" y="15" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">CONDENSER · Q_OUT</text>

  <!-- Heat input arrows (top & bottom left) -->
  <g stroke="#fb923c" stroke-width="2" stroke-linecap="round">
    <line x1="84" y1="34" x2="84" y2="54"/><polyline points="79,49 84,55 89,49"/>
    <line x1="116" y1="34" x2="116" y2="54"/><polyline points="111,49 116,55 121,49"/>
    <line x1="148" y1="34" x2="148" y2="54"/><polyline points="143,49 148,55 153,49"/>

    <line x1="84" y1="176" x2="84" y2="156"/><polyline points="79,161 84,155 89,161"/>
    <line x1="116" y1="176" x2="116" y2="156"/><polyline points="111,161 116,155 121,161"/>
    <line x1="148" y1="176" x2="148" y2="156"/><polyline points="143,161 148,155 153,161"/>
  </g>

  <!-- Heat rejection arrows (top & bottom right) -->
  <g stroke="#38bdf8" stroke-width="2" stroke-linecap="round">
    <line x1="372" y1="54" x2="372" y2="34"/><polyline points="367,39 372,33 377,39"/>
    <line x1="404" y1="54" x2="404" y2="34"/><polyline points="399,39 404,33 409,39"/>
    <line x1="436" y1="54" x2="436" y2="34"/><polyline points="431,39 436,33 441,39"/>

    <line x1="372" y1="156" x2="372" y2="176"/><polyline points="367,171 372,177 377,171"/>
    <line x1="404" y1="156" x2="404" y2="176"/><polyline points="399,171 404,177 409,171"/>
    <line x1="436" y1="156" x2="436" y2="176"/><polyline points="431,171 436,177 441,171"/>
  </g>

  <!-- Outer heat pipe casing -->
  <rect x="44" y="62" width="432" height="86" rx="18" fill="#0b1622" stroke="url(#hpWall)" stroke-width="3"/>
  <!-- Porous wick layer (dashed lining) -->
  <rect x="54" y="72" width="412" height="66" rx="11" fill="url(#vaporCore)" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="4 3"/>

  <!-- Vapor flow forward (centerline) -->
  <g stroke="#f8fafc" stroke-width="2" stroke-linecap="round">
    <line x1="110" y1="105" x2="405" y2="105"/>
    <polyline points="200,99 209,105 200,111"/>
    <polyline points="300,99 309,105 300,111"/>
    <polyline points="396,99 406,105 396,111"/>
  </g>
  <text x="260" y="96" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="0.08em">VAPOR FLOW →</text>

  <!-- Liquid return along wick (top & bottom inner tracks) -->
  <g stroke="#22d3ee" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="round">
    <line x1="396" y1="81" x2="120" y2="81"/>
    <polyline points="128,77 120,81 128,85" stroke-dasharray="none"/>
    <line x1="396" y1="129" x2="120" y2="129"/>
    <polyline points="128,125 120,129 128,133" stroke-dasharray="none"/>
  </g>
  <text x="260" y="123" text-anchor="middle" fill="#67e8f9" font-family="JetBrains Mono, monospace" font-size="9">← CAPILLARY / CONDENSATE RETURN</text>

  <!-- Bottom technical ticks -->
  <text x="44" y="198" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="9.5">Z1..Z10 THERMAL NETWORK</text>
  <text x="476" y="198" text-anchor="end" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="9.5">HPA · THAILAND</text>
</svg>`;
}

function renderLayout({ activeNav, titleEn, titleTh, descEn, descTh, canonicalPath, content }) {
  const s = siteData.site;
  const ui = siteData.ui;
  const canonicalUrl = `${s.base_url}${canonicalPath}`;

  const navItems = siteData.nav
    .map((item) => {
      const cls = item.id === activeNav ? 'nav-link is-active' : 'nav-link';
      return `<a class="${cls}" href="${esc(item.href)}">${bi(item.en, item.th)}</a>`;
    })
    .join('\n          ');

  return `<!DOCTYPE html>
<html lang="en" data-lang="en" data-title-en="${esc(titleEn)}" data-title-th="${esc(titleTh)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titleEn)}</title>
  <meta name="description" content="${esc(descEn)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <link rel="icon" type="image/png" href="/assets/favicon.png">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(titleEn)}">
  <meta property="og:description" content="${esc(descEn)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${esc(s.base_url)}/assets/hpa-logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script>
    (function () {
      try {
        var params = new URLSearchParams(window.location.search);
        var q = params.get('lang');
        var saved = localStorage.getItem('hpa_lang');
        var lang = (q === 'th' || q === 'en') ? q : (saved === 'th' ? 'th' : 'en');
        document.documentElement.setAttribute('data-lang', lang);
        document.documentElement.setAttribute('lang', lang);
        if (q === 'th' || q === 'en') localStorage.setItem('hpa_lang', q);
      } catch (e) {}
    })();
  </script>
  <link rel="stylesheet" href="/assets/styles.css">
</head>
<body>
  <div class="phase-topbar" aria-hidden="true"></div>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <img class="brand-logo" src="/assets/hpa-logo.png" alt="Heat Pipe and Heat System Association (HPA) Logo" width="44" height="44">
        <span class="brand-text">
          <span class="brand-abbr">${bi(s.short_en, s.short_th)}</span>
          <span class="brand-sub">${bi(s.name_en, s.name_th)}</span>
        </span>
      </a>

      <nav class="nav-desktop" aria-label="Primary navigation">
        ${navItems}
      </nav>

      <div class="header-actions">
        <div class="lang-toggle" role="group" aria-label="Language switcher">
          <button type="button" class="lang-btn" data-set-lang="en" aria-pressed="true">EN</button>
          <button type="button" class="lang-btn" data-set-lang="th" aria-pressed="false">ไทย</button>
        </div>
        <button type="button" id="menuToggle" class="menu-btn" aria-expanded="false" aria-controls="mobileDrawer">
          ${bi(ui.menu_en, ui.menu_th)}
        </button>
      </div>
    </div>

    <div id="mobileDrawer" class="mobile-drawer">
      <nav class="mobile-nav-list" aria-label="Mobile navigation">
        ${navItems}
      </nav>
    </div>
  </header>

  <main>
${content}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">
            <img class="footer-logo" src="/assets/hpa-logo.png" alt="HPA Logo" width="52" height="52">
            <div>
              <div class="footer-title">${bi(s.name_en, s.name_th)}</div>
              <div class="footer-sub">${bi('HPA · Thailand', 'สทรร · ประเทศไทย')}</div>
            </div>
          </div>
          <p style="margin:0;font-size:13.5px;color:#94a3b8;max-width:340px;">
            ${bi(ui.footer_org_en, ui.footer_org_th)}
          </p>
        </div>

        <div>
          <h4>${bi(ui.footer_nav_en, ui.footer_nav_th)}</h4>
          <ul class="footer-links">
            ${siteData.nav.map((item) => `<li><a href="${esc(item.href)}">${bi(item.en, item.th)}</a></li>`).join('\n            ')}
            <li><a href="/membership/">${bi('Membership', 'สมัครสมาชิก')}</a></li>
          </ul>
        </div>

        <div>
          <h4>${bi(ui.footer_ecosystem_en, ui.footer_ecosystem_th)}</h4>
          <ul class="footer-links">
            <li><a href="${esc(programsData.heatpipe_labs.url)}" target="_blank" rel="noopener">Heat Pipe Labs (ESDU) ↗</a></li>
            <li><a href="${esc(programsData.conferences[0].url)}" target="_blank" rel="noopener">STISWB 2027 ↗</a></li>
            <li><a href="${esc(programsData.conferences[1].url)}" target="_blank" rel="noopener">HS-STISWB 2027 ↗</a></li>
            <li><a href="/stiswb-conference/proceedings/">${bi('Conference Proceedings', 'คลัง Proceedings')}</a></li>
          </ul>
        </div>

        <div>
          <h4>${bi(ui.footer_contact_en, ui.footer_contact_th)}</h4>
          <ul class="footer-links">
            <li style="color:#94a3b8;line-height:1.55;">${bi(s.address_en, s.address_th)}</li>
            <li><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></li>
            <li><a href="https://wa.me/${esc(s.whatsapp_digits)}" target="_blank" rel="noopener">WhatsApp: ${esc(s.whatsapp)}</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${esc(s.founded)}–2027 ${bi(s.name_full_en, s.name_full_th)}</span>
        <span>${esc(s.domain)}</span>
      </div>
    </div>
  </footer>

  <script src="/assets/app.js"></script>
</body>
</html>
`;
}

function renderLabsSpotlight(showFullDetails) {
  const labs = programsData.heatpipe_labs;
  return `
    <div class="labs-spotlight">
      <div class="labs-top">
        <div>
          <div class="kicker">${bi(labs.badge_en, labs.badge_th)}</div>
          <h2>${bi(labs.title_en, labs.title_th)}</h2>
          <p>${bi(labs.desc_en, labs.desc_th)}</p>
        </div>
        <a class="btn btn-primary" href="${esc(labs.url)}" target="_blank" rel="noopener">
          ${bi('Open Heat Pipe Labs ↗', 'เปิด Heat Pipe Labs ↗')}
        </a>
      </div>

      <div class="labs-pills">
        ${labs.highlights.map((h) => `<span class="lab-pill">${bi(h.en, h.th)}</span>`).join('\n        ')}
      </div>

      <div class="labs-grid">
        ${labs.modules
          .map(
            (m) => `
        <a class="lab-module" href="${esc(m.url)}" target="_blank" rel="noopener">
          <div>
            <div class="lab-code">${esc(m.code)}</div>
            <h3>${bi(m.title_en, m.title_th)}</h3>
            <p>${bi(m.desc_en, m.desc_th)}</p>
          </div>
          <span class="lab-link">${bi('Launch module ↗', 'เปิดโมดูลคำนวณ ↗')}</span>
        </a>`
          )
          .join('')}
      </div>
      ${
        showFullDetails
          ? `<p style="margin:20px 0 0;font-size:13px;color:#94a3b8;">${bi(
              'Publicly hosted on Cloudflare Pages (heatpipe-labs.pages.dev). Open access with CSV/JSON export and print-ready PDF reports.',
              'เปิดให้ใช้งานสาธารณะฟรีบน Cloudflare Pages (heatpipe-labs.pages.dev) รองรับการส่งออก CSV/JSON และพิมพ์รายงาน PDF โดยไม่ต้องลงทะเบียน'
            )}</p>`
          : ''
      }
    </div>`;
}

function renderConferenceCards() {
  return `
      <div class="grid-2">
        ${programsData.conferences
          .map((c) => {
            const isHs = c.id === 'hs-stiswb';
            return `
        <article id="${esc(c.id)}" class="card card-hover conf-card${isHs ? ' is-hs' : ''}">
          <div class="card-code${isHs ? ' card-code-cryo' : ''}">${bi(c.tag_en, c.tag_th)}</div>
          <h3 class="conf-acronym">${esc(c.acronym)}</h3>
          <div class="conf-full">${bi(c.title_en, c.title_th)}</div>
          <p>${bi(c.desc_en, c.desc_th)}</p>
          <div class="card-meta">
            <span>${bi(`Dates: ${c.dates_en}`, `วันที่จัดงาน: ${c.dates_th}`)}</span>
            <span>${bi(`Venue: ${c.venue_en}`, `สถานที่: ${c.venue_th}`)}</span>
          </div>
          <div class="card-foot">
            <a class="btn ${isHs ? 'btn-cryo' : 'btn-primary'}" href="${esc(c.url)}" target="_blank" rel="noopener">
              ${bi(c.cta_en + ' ↗', c.cta_th + ' ↗')}
            </a>
          </div>
        </article>`;
          })
          .join('')}
      </div>`;
}

function buildHomePage() {
  const h = siteData.hero;
  const vm = siteData.vision_mission;
  const s = siteData.site;

  const content = `
    <section class="hero">
      <div class="container">
        <div class="hero-grid">
          <div>
            <div class="kicker">${bi(h.kicker_en, h.kicker_th)}</div>
            <h1>${bi(h.title_en, h.title_th)}</h1>
            <p class="hero-sub">${bi(h.subtitle_en, h.subtitle_th)}</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="${esc(h.cta_primary_href)}">${bi(h.cta_primary_en, h.cta_primary_th)}</a>
              <a class="btn btn-ghost-dark" href="${esc(h.cta_secondary_href)}">${bi(h.cta_secondary_en, h.cta_secondary_th)}</a>
            </div>
          </div>

          <div class="schematic-card">
            <div class="schematic-head">
              <div class="schematic-brand">
                <img class="schematic-logo" src="/assets/hpa-logo.png" alt="HPA Official Emblem" width="52" height="52">
                <div>
                  <div class="schematic-code">HPA · สทรร · TWO-PHASE THERMAL SYSTEM</div>
                  <div class="schematic-title">${bi(s.name_en, s.name_th)}</div>
                </div>
              </div>
            </div>
            ${renderHeatPipeSchematicSvg()}
            <div class="schematic-caption">
              <span class="hot">Q_in · Evaporator</span>
              <span>Two-Phase Transport</span>
              <span class="cold">Q_out · Condenser</span>
            </div>
          </div>
        </div>

        <div class="metrics-strip">
          ${h.metrics
            .map(
              (m) => `
          <div>
            <div class="metric-val">${esc(m.value)}</div>
            <div class="metric-label">${bi(m.en, m.th)}</div>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${renderLabsSpotlight(false)}
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head-row">
          <div>
            <div class="kicker kicker-light">${bi('TECHNICAL SCOPE', 'ขอบเขตความเชี่ยวชาญ')}</div>
            <h2>${bi('Five Core Areas of Focus', '5 สาขาความเชี่ยวชาญหลักของสมาคม')}</h2>
            <p class="section-lead">${bi(
              'Advancing fundamental thermal research and industrial energy solutions across Thailand and the Asia-Pacific region.',
              'ขับเคลื่อนงานวิจัยความร้อนเชิงลึกและโซลูชันพลังงานในภาคอุตสาหกรรมทั้งในประเทศไทยและภูมิภาคเอเชียแปซิฟิก'
            )}</p>
          </div>
          <a class="btn btn-outline" href="/about/">${bi('About HPA & Executive Board →', 'เกี่ยวกับสมาคมและคณะกรรมการ →')}</a>
        </div>

        <div class="grid-5">
          ${siteData.focus_areas
            .map(
              (f) => `
          <div class="focus-card">
            <div class="card-code">${esc(f.code)}</div>
            <h3>${bi(f.en, f.th)}</h3>
            <p>${bi(f.desc_en, f.desc_th)}</p>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head-row">
          <div>
            <div class="kicker kicker-light">${bi('ANNUAL CONFERENCES · ORGANIZED BY HPA', 'การประชุมวิชาการนานาชาติประจำปีโดยสมาคมฯ')}</div>
            <h2>${bi('Flagship International Conferences', 'งานประชุมวิชาการนานาชาติของสมาคม')}</h2>
            <p class="section-lead">${bi(
              'Two independent international forums organized by HPA — each hosted on its own dedicated portal.',
              'สองเวทีประชุมวิชาการนานาชาติที่จัดโดยสมาคมฯ โดยแยกเว็บไซต์และกลุ่มเป้าหมายอย่างชัดเจน'
            )}</p>
          </div>
          <a class="btn btn-outline" href="/stiswb-conference/proceedings/">${bi('Browse Past Proceedings →', 'ดูคลัง Proceedings ย้อนหลัง →')}</a>
        </div>
        ${renderConferenceCards()}
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head-row">
          <div>
            <div class="kicker kicker-light">${bi('GLOBAL NETWORK & STEM', 'เครือข่ายนานาชาติและบริการวิชาการ')}</div>
            <h2>${bi('International Exchange, Schools & Outreach', 'โครงการแลกเปลี่ยนสากล สะเต็มศึกษา และบริการวิชาการ')}</h2>
          </div>
          <a class="btn btn-outline" href="/programs/">${bi('All Programs →', 'ดูโครงการทั้งหมด →')}</a>
        </div>

        <div class="grid-3">
          ${[...programsData.international_programs, programsData.outreach_services[0]]
            .map(
              (p) => `
          <article class="card card-hover">
            <div class="card-code card-code-cryo">${esc(p.code)}</div>
            <h3>${bi(p.title_en, p.title_th)}</h3>
            <p>${bi(p.desc_en, p.desc_th)}</p>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          <div class="card">
            <div class="card-code">${bi('GOVERNANCE · 4-YEAR TERM', 'การบริหารงาน · วาระ 4 ปี')}</div>
            <h3>${bi('Honorary Members & Executive Board', 'สมาชิกกิตติมศักดิ์และคณะกรรมการบริหาร')}</h3>
            <p>${bi(committeeData.governance_note_en, committeeData.governance_note_th)}</p>
            <div class="card-foot">
              <a class="btn btn-outline" href="/about/#committee">${bi('View Full Committee Roster →', 'ดูรายชื่อคณะกรรมการทั้งหมด →')}</a>
            </div>
          </div>

          <div class="card">
            <div class="card-code card-code-cryo">${bi('HEADQUARTERS · CHIANG MAI', 'สำนักงานใหญ่ · เชียงใหม่')}</div>
            <h3>${bi('Connect with HPA Thailand', 'ติดต่อสมาคมท่อความร้อนและระบบความร้อน')}</h3>
            <p>${bi(vm.vision_en, vm.vision_th)}</p>
            <div class="card-meta">
              <span>${esc(s.email)}</span>
              <span>WhatsApp: ${esc(s.whatsapp)}</span>
            </div>
            <div class="card-foot">
              <a class="btn btn-cryo" href="/contact/">${bi('Contact & Location →', 'ดูที่อยู่และช่องทางติดต่อ →')}</a>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'home',
    titleEn: 'Heat Pipe and Heat System Association (HPA), Thailand',
    titleTh: 'สมาคมท่อความร้อนและระบบความร้อน (สทรร) ประเทศไทย',
    descEn: h.subtitle_en,
    descTh: h.subtitle_th,
    canonicalPath: '/',
    content
  });
}

function buildAboutPage() {
  const vm = siteData.vision_mission;
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('ESTABLISHED 2022 · NON-PROFIT SOCIETY', 'จดทะเบียนก่อตั้ง พ.ศ. 2565 · องค์กรไม่แสวงหากำไร')}</div>
        <h1>${bi('About the Association', 'เกี่ยวกับสมาคมท่อความร้อนและระบบความร้อน')}</h1>
        <p>${bi(vm.summary_en, vm.summary_th)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="vision-box">
          <div class="card-code">${bi('VISION', 'วิสัยทัศน์')}</div>
          <p>${bi(vm.vision_en, vm.vision_th)}</p>
        </div>

        <div class="section-head">
          <div class="kicker kicker-light">${bi('MISSION', 'พันธกิจ')}</div>
          <h2>${bi('Five Core Missions', 'พันธกิจหลัก 5 ประการ')}</h2>
        </div>

        <div class="mission-list">
          ${vm.missions
            .map(
              (m) => `
          <div class="mission-item">
            <span class="mission-num">${esc(m.code)}</span>
            <div>${bi(m.en, m.th)}</div>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('CORE OBJECTIVES', 'วัตถุประสงค์หลัก')}</div>
          <h2>${bi('Operational Scope & Public Mandate', 'วัตถุประสงค์และขอบเขตการดำเนินงาน')}</h2>
        </div>
        <div class="grid-3">
          ${vm.objectives
            .map(
              (o, idx) => `
          <div class="card">
            <div class="card-code">OBJ-0${idx + 1}</div>
            <h3>${bi(o.title_en, o.title_th)}</h3>
            <p>${bi(o.desc_en, o.desc_th)}</p>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section id="committee" class="section">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('GOVERNANCE', 'คณะผู้บริหารสมาคม')}</div>
          <h2>${bi('Honorary Members & Executive Board', 'สมาชิกกิตติมศักดิ์และคณะกรรมการบริหาร')}</h2>
          <p class="section-lead">${bi(committeeData.governance_note_en, committeeData.governance_note_th)}</p>
        </div>

        <h3 style="margin:0 0 14px;font-size:15px;font-family:var(--font-mono);color:var(--copper);text-transform:uppercase;letter-spacing:0.06em;">
          ${bi('Honorary Members', 'สมาชิกกิตติมศักดิ์')}
        </h3>
        <div class="grid-2" style="margin-bottom:34px;">
          ${committeeData.honorary
            .map(
              (m) => `
          <div class="member-card is-lead">
            <div class="member-role">${bi(m.role_en, m.role_th)}</div>
            <div class="member-name">${esc(m.name)}</div>
          </div>`
            )
            .join('')}
        </div>

        <h3 style="margin:0 0 14px;font-size:15px;font-family:var(--font-mono);color:var(--cryo);text-transform:uppercase;letter-spacing:0.06em;">
          ${bi('Executive Board (4-Year Term)', 'คณะกรรมการบริหาร (วาระ 4 ปี)')}
        </h3>
        <div class="committee-grid">
          ${committeeData.board
            .map(
              (m) => `
          <div class="member-card${m.tier === 'lead' ? ' is-lead' : ''}">
            <div class="member-role">${bi(m.role_en, m.role_th)}</div>
            <div class="member-name">${esc(m.name)}</div>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'about',
    titleEn: 'About & Executive Board — HPA Thailand',
    titleTh: 'เกี่ยวกับสมาคมและคณะกรรมการบริหาร — สทรร',
    descEn: vm.summary_en,
    descTh: vm.summary_th,
    canonicalPath: '/about/',
    content
  });
}

function buildLabsPage() {
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('ENGINEERING WORKBENCH & STEM', 'เครื่องมือวิศวกรรมและสื่อการเรียนรู้')}</div>
        <h1>${bi('Heat Pipe Labs & STEM Resources', 'ห้องปฏิบัติการเสมือนท่อความร้อนและสื่อสะเต็มศึกษา')}</h1>
        <p>${bi(
          'Open interactive ESDU-based engineering calculators, design optimization tools, teaching worksheets, and STEM outreach materials curated by HPA.',
          'ชุดเครื่องมือคำนวณและจำลองท่อความร้อนมาตรฐาน ESDU แบบโต้ตอบ เครื่องมือออปติไมซ์ ใบงานการสอน-วิจัย และสื่อสะเต็มศึกษาที่สมาคมฯ พัฒนาและสนับสนุน'
        )}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${renderLabsSpotlight(true)}
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('OUTREACH & SERVICES', 'สะเต็มศึกษาและบริการวิชาการ')}</div>
          <h2>${bi('STEM Education & Industry Workshops', 'สื่อการเรียนรู้สะเต็มศึกษาและบริการอบรมวิชาการ')}</h2>
        </div>
        <div class="grid-2">
          ${programsData.outreach_services
            .map(
              (item) => `
          <article id="${esc(item.id)}" class="card">
            <div class="card-code">${esc(item.code)}</div>
            <h3>${bi(item.title_en, item.title_th)}</h3>
            <p>${bi(item.desc_en, item.desc_th)}</p>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'labs',
    titleEn: 'Heat Pipe Labs & STEM Resources — HPA Thailand',
    titleTh: 'ห้องปฏิบัติการเสมือน Heat Pipe Labs — สทรร',
    descEn: programsData.heatpipe_labs.desc_en,
    descTh: programsData.heatpipe_labs.desc_th,
    canonicalPath: '/labs/',
    content
  });
}

function buildProgramsPage() {
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('CONFERENCES & INTERNATIONAL COLLABORATION', 'การประชุมวิชาการและความร่วมมือระดับสากล')}</div>
        <h1>${bi('Conferences & International Programs', 'งานประชุมวิชาการและโครงการความร่วมมือนานาชาติ')}</h1>
        <p>${bi(
          'HPA organizes annual international academic conferences and coordinates global exchange schools and technical training networks across Asia.',
          'สมาคมฯ จัดการประชุมวิชาการนานาชาติประจำปีและประสานงานโครงการแลกเปลี่ยนทางวิทยาศาสตร์และฝึกอบรมระดับนานาชาติร่วมกับสถาบันชั้นนำในเอเชีย'
        )}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('ANNUAL CONFERENCES', 'การประชุมวิชาการประจำปี')}</div>
          <h2>${bi('STISWB & HS-STISWB', 'งานประชุมวิชาการ STISWB และ HS-STISWB')}</h2>
          <p class="section-lead">${bi(
            'Each conference operates on its own dedicated portal with independent registration, templates, and programme details.',
            'แต่ละงานประชุมมีเว็บไซต์แยกเป็นอิสระ พร้อมรายละเอียดการลงทะเบียน แบบฟอร์มบทความ และกำหนดการเฉพาะของงานนั้นๆ'
          )}</p>
        </div>
        ${renderConferenceCards()}
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('EXCHANGE & TRAINING SCHOOLS', 'โครงการแลกเปลี่ยนและโรงเรียนฝึกอบรมสากล')}</div>
          <h2>${bi('International Academic Collaborations', 'ความร่วมมือทางวิชาการระดับนานาชาติ')}</h2>
        </div>
        <div class="grid-2">
          ${programsData.international_programs
            .map(
              (p) => `
          <article id="${esc(p.id)}" class="card">
            <div class="card-code card-code-cryo">${esc(p.code)}</div>
            <h3>${bi(p.title_en, p.title_th)}</h3>
            <p>${bi(p.desc_en, p.desc_th)}</p>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('SERVICES & OUTREACH', 'บริการวิชาการและสะเต็มศึกษา')}</div>
          <h2>${bi('Workshops, Consulting & STEM Outreach', 'การอบรมเชิงปฏิบัติการ ที่ปรึกษา และสะเต็มศึกษา')}</h2>
        </div>
        <div class="grid-2">
          ${programsData.outreach_services
            .map(
              (p) => `
          <article class="card">
            <div class="card-code">${esc(p.code)}</div>
            <h3>${bi(p.title_en, p.title_th)}</h3>
            <p>${bi(p.desc_en, p.desc_th)}</p>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'programs',
    titleEn: 'Conferences & International Programs — HPA Thailand',
    titleTh: 'งานประชุมวิชาการและโครงการนานาชาติ — สทรร',
    descEn: 'STISWB, HS-STISWB, Sakura Science Exchange Program, ASSCA, and professional training organized by HPA Thailand.',
    descTh: 'งานประชุมนานาชาติ STISWB, HS-STISWB, โครงการแลกเปลี่ยน Sakura, ASSCA และบริการวิชาการโดยสมาคมท่อความร้อนและระบบความร้อน',
    canonicalPath: '/programs/',
    content
  });
}

function buildProceedingsPage() {
  const allRows = [
    ...proceedingsData.stiswb.map((item) => ({ ...item, series: 'STISWB' })),
    ...proceedingsData.hs_stiswb.map((item) => ({ ...item, series: 'HS-STISWB' }))
  ].sort((a, b) => b.year - a.year || a.series.localeCompare(b.series));

  const rowsHtml = allRows
    .map((r) => {
      const searchStr = `${r.series} ${r.edition} ${r.year} ${r.location} ${r.venue}`;
      let actionHtml = `<span class="badge badge-archive">${bi('Archive link pending', 'กำลังเชื่อมต่อไฟล์')}</span>`;
      if (r.url) {
        const labelEn = r.status === 'upcoming' ? 'Conference portal ↗' : 'View proceedings ↗';
        const labelTh = r.status === 'upcoming' ? 'เปิดเว็บไซต์งาน ↗' : 'ดูไฟล์ Proceedings ↗';
        actionHtml = `<a href="${esc(r.url)}" target="_blank" rel="noopener" style="font-weight:600;white-space:nowrap;">${bi(labelEn, labelTh)}</a>`;
      }
      const statusBadge =
        r.status === 'upcoming'
          ? `<span class="badge badge-upcoming">${bi('Upcoming', 'กำลังจะจัดขึ้น')}</span>`
          : `<span class="badge badge-series">${esc(r.series)}</span>`;

      return `
            <tr data-archive-row data-series="${esc(r.series)}" data-search="${esc(searchStr)}">
              <td style="font-family:var(--font-mono);font-weight:600;white-space:nowrap;">${esc(r.year)}</td>
              <td style="white-space:nowrap;">${statusBadge}</td>
              <td style="font-weight:700;color:var(--navy-950);white-space:nowrap;">${esc(r.series)} ${esc(r.edition)}</td>
              <td>
                <div style="font-weight:600;color:var(--ink);">${esc(r.location)}</div>
                ${r.venue ? `<div style="font-size:13px;color:var(--ink-soft);">${esc(r.venue)}</div>` : ''}
              </td>
              <td style="text-align:right;">${actionHtml}</td>
            </tr>`;
    })
    .join('');

  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('PUBLICATION ARCHIVE · 2009–2027', 'คลังเอกสารสืบเนื่อง · 2009–2027')}</div>
        <h1>${bi('Conference Proceedings Archive', 'คลังเอกสารสืบเนื่องการประชุมวิชาการ (Proceedings)')}</h1>
        <p>${bi(proceedingsData.note_en, proceedingsData.note_th)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="archive-controls">
          <input id="archiveSearch" class="search-input" type="search" placeholder="Search year, city, country, or venue (e.g. Tsukuba, 2024, Laos)..." aria-label="Search conference proceedings">
          <div class="filter-tabs" role="group" aria-label="Filter by conference series">
            <button type="button" class="filter-tab is-active" data-series-filter="all">${bi('All Editions', 'ทั้งหมด')} (${allRows.length})</button>
            <button type="button" class="filter-tab" data-series-filter="STISWB">STISWB (${proceedingsData.stiswb.length})</button>
            <button type="button" class="filter-tab" data-series-filter="HS-STISWB">HS-STISWB (${proceedingsData.hs_stiswb.length})</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="archive-table">
            <thead>
              <tr>
                <th>${bi('Year', 'ปี')}</th>
                <th>${bi('Series', 'ชุดการประชุม')}</th>
                <th>${bi('Edition', 'ครั้งที่')}</th>
                <th>${bi('Location & Venue', 'สถานที่จัดงาน')}</th>
                <th style="text-align:right;">${bi('Access', 'เข้าถึง')}</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'proceedings',
    titleEn: 'Conference Proceedings Archive — HPA Thailand',
    titleTh: 'คลังเอกสารสืบเนื่อง Proceedings — สทรร',
    descEn: proceedingsData.note_en,
    descTh: proceedingsData.note_th,
    canonicalPath: '/stiswb-conference/proceedings/',
    content
  });
}

function buildMembershipPage() {
  const categories = [
    {
      code: 'CAT-01',
      title_en: 'Ordinary Member',
      title_th: 'สมาชิกสามัญ',
      desc_en: 'For individuals, corporate bodies, or educational institutions meeting the association qualifications and actively participating in HPA activities.',
      desc_th: 'สำหรับบุคคล นิติบุคคล หรือสถาบันการศึกษาที่มีคุณสมบัติตามข้อบังคับสมาคม และมีส่วนร่วมในกิจกรรมของสมาคมอย่างต่อเนื่อง'
    },
    {
      code: 'CAT-02',
      title_en: 'Associate Member',
      title_th: 'สมาชิกวิสามัญ',
      desc_en: 'For individuals, corporate bodies, or educational institutions interested in thermal and energy systems wishing to begin their involvement.',
      desc_th: 'สำหรับบุคคล นิติบุคคล หรือสถาบันการศึกษาที่สนใจด้านท่อความร้อนและระบบพลังงาน และต้องการเริ่มต้นร่วมกิจกรรมกับสมาคม'
    },
    {
      code: 'CAT-03',
      title_en: 'Honorary Member',
      title_th: 'สมาชิกกิตติมศักดิ์',
      desc_en: 'For distinguished scholars or patrons who have made significant contributions to the association, upon invitation by the Executive Board.',
      desc_th: 'สำหรับผู้ทรงคุณวุฒิหรือผู้มีอุปการคุณที่สร้างคุณูปการแก่สมาคม โดยได้รับคำเชิญจากมติคณะกรรมการบริหาร'
    }
  ];

  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('HPA MEMBERSHIP', 'สมาชิกสมาคม สทรร')}</div>
        <h1>${bi('Association Membership', 'การสมัครสมาชิกสมาคม')}</h1>
        <p>${bi(
          'HPA welcomes academics, engineers, researchers, students, and organizations working across heat pipes, thermal management, and energy systems.',
          'สมาคมท่อความร้อนและระบบความร้อนยินดีต้อนรับนักวิชาการ วิศวกร นักวิจัย นักศึกษา และหน่วยงานที่สนใจด้านท่อความร้อนและระบบพลังงาน'
        )}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice-box" style="margin-bottom:32px;">
          <h3>${bi('Online Membership Portal — Coming in Final Release', 'ระบบสมัครสมาชิกออนไลน์ — กำลังจัดทำในเฟสสุดท้าย')}</h3>
          <p>${bi(
            'The updated online membership registration workflow is scheduled for the final phase of this portal upgrade. In the meantime, please contact the Association Registrar via email or WhatsApp.',
            'รายละเอียดและแบบฟอร์มสมัครสมาชิกออนไลน์ฉบับปรับปรุงจะเปิดใช้งานในเฟสสุดท้ายของการปรับปรุงเว็บไซต์ ระหว่างนี้สามารถสอบถามข้อมูลการสมัครได้โดยตรงผ่านอีเมลหรือ WhatsApp ของสมาคมฯ'
          )}</p>
          <div style="margin-top:16px;">
            <a class="btn btn-cryo" href="/contact/">${bi('Contact the Registrar →', 'ติดต่อฝ่ายนายทะเบียน →')}</a>
          </div>
        </div>

        <div class="grid-3">
          ${categories
            .map(
              (c) => `
          <div class="card">
            <div class="card-code">${esc(c.code)}</div>
            <h3>${bi(c.title_en, c.title_th)}</h3>
            <p>${bi(c.desc_en, c.desc_th)}</p>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'membership',
    titleEn: 'Membership — HPA Thailand',
    titleTh: 'สมาชิกสมาคม — สทรร',
    descEn: 'Membership categories for the Heat Pipe and Heat System Association (HPA), Thailand.',
    descTh: 'ประเภทสมาชิกของสมาคมท่อความร้อนและระบบความร้อน (สทรร)',
    canonicalPath: '/membership/',
    content
  });
}

function buildContactPage() {
  const s = siteData.site;
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('CONTACT & HEADQUARTERS', 'ติดต่อสมาคมและสำนักงานใหญ่')}</div>
        <h1>${bi('Contact HPA Thailand', 'ติดต่อสมาคมท่อความร้อนและระบบความร้อน')}</h1>
        <p>${bi(
          'Reach out for academic collaborations, technical consulting, conference inquiries, or association matters.',
          'ติดต่อสอบถามความร่วมมือทางวิชาการ บริการที่ปรึกษาทางวิศวกรรม งานประชุมวิชาการ หรือข้อมูลทั่วไปของสมาคมฯ'
        )}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-3">
          <div class="card">
            <div class="card-code">EMAIL</div>
            <h3>${bi('Official Email', 'อีเมลทางการ')}</h3>
            <p style="margin-bottom:14px;">${bi('For general inquiries, partnerships, and official correspondence.', 'สำหรับติดต่อประสานงาน ความร่วมมือ และเอกสารทางการ')}</p>
            <div class="card-foot">
              <a class="btn btn-primary" href="mailto:${esc(s.email)}">${esc(s.email)}</a>
            </div>
          </div>

          <div class="card">
            <div class="card-code card-code-cryo">WHATSAPP</div>
            <h3>${bi('Direct Messaging', 'ติดต่อผ่าน WhatsApp')}</h3>
            <p style="margin-bottom:14px;">${bi('Quick coordination for international participants and partners.', 'ช่องทางประสานงานรวดเร็วสำหรับผู้ร่วมงานและเครือข่ายต่างประเทศ')}</p>
            <div class="card-foot">
              <a class="btn btn-cryo" href="https://wa.me/${esc(s.whatsapp_digits)}" target="_blank" rel="noopener">${esc(s.whatsapp)} ↗</a>
            </div>
          </div>

          <div class="card">
            <div class="card-code">HEADQUARTERS</div>
            <h3>${bi('Chiang Mai Office', 'สำนักงานใหญ่ เชียงใหม่')}</h3>
            <p style="margin-bottom:14px;">${bi(s.address_en, s.address_th)}</p>
            <div class="card-foot">
              <a class="btn btn-outline" href="${esc(s.maps_url)}" target="_blank" rel="noopener">${bi('Open in Google Maps ↗', 'เปิดใน Google Maps ↗')}</a>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'contact',
    titleEn: 'Contact — HPA Thailand',
    titleTh: 'ติดต่อสมาคม — สทรร',
    descEn: `Contact the Heat Pipe and Heat System Association (HPA), Chiang Mai, Thailand. Email: ${s.email}`,
    descTh: `ติดต่อสมาคมท่อความร้อนและระบบความร้อน (สทรร) เชียงใหม่ อีเมล ${s.email}`,
    canonicalPath: '/contact/',
    content
  });
}

function writePage(relPath, html) {
  const fullPath = path.join(DIST_DIR, relPath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, html, 'utf8');
}

function build() {
  if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
  }
  ensureDir(DIST_DIR);

  copyDir(ASSETS_DIR, path.join(DIST_DIR, 'assets'));

  const pages = [
    ['index.html', buildHomePage(), '/'],
    ['about/index.html', buildAboutPage(), '/about/'],
    ['labs/index.html', buildLabsPage(), '/labs/'],
    ['programs/index.html', buildProgramsPage(), '/programs/'],
    ['stiswb-conference/proceedings/index.html', buildProceedingsPage(), '/stiswb-conference/proceedings/'],
    ['membership/index.html', buildMembershipPage(), '/membership/'],
    ['contact/index.html', buildContactPage(), '/contact/']
  ];

  for (const [relPath, html] of pages) {
    writePage(relPath, html);
  }

  // Legacy Google Sites URL preservation via Cloudflare Pages _redirects
  const redirects = [
    '# Preserve legacy heatpipethailand.org Google Sites URLs',
    '/home / 301',
    '/about-us /about/ 301',
    '/sakura-program /programs/#sakura 301',
    '/contact-us /contact/ 301',
    '/registration /membership/ 301',
    '/stiswb-conference /programs/#stiswb 301',
    '/stiswb-conference/stiswb-conference /programs/#stiswb 301',
    '/high-school-stiswb /programs/#hs-stiswb 301',
    '/stiswb-conference/high-school-stiswb /programs/#hs-stiswb 301',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(DIST_DIR, '_redirects'), redirects, 'utf8');

  // Sitemap & robots.txt
  const baseUrl = siteData.site.base_url;
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([, , urlPath]) => `  <url><loc>${baseUrl}${urlPath}</loc></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`Built ${pages.length} bilingual pages + assets + _redirects + sitemap.xml into dist/`);
}

build();
