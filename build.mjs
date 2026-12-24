#!/usr/bin/env node
/**
 * Zero-dependency static site generator for Heat Pipe and Heat System Association (HPA), Thailand.
 * Faithfully migrates and modernizes all original heatpipethailand.org pages in bilingual EN / TH.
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
    if (entry.isDirectory()) copyDir(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

function renderHeatPipeSchematicSvg() {
  return `
<svg class="schematic-svg" viewBox="0 0 520 205" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two-phase heat pipe schematic">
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
  <line x1="44" y1="22" x2="188" y2="22" stroke="#fb923c" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="116" y="15" text-anchor="middle" fill="#fb923c" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">EVAPORATOR · Q_IN</text>
  <line x1="196" y1="22" x2="324" y2="22" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="260" y="15" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">ADIABATIC</text>
  <line x1="332" y1="22" x2="476" y2="22" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="404" y="15" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600">CONDENSER · Q_OUT</text>
  <g stroke="#fb923c" stroke-width="2" stroke-linecap="round">
    <line x1="84" y1="34" x2="84" y2="54"/><polyline points="79,49 84,55 89,49"/>
    <line x1="116" y1="34" x2="116" y2="54"/><polyline points="111,49 116,55 121,49"/>
    <line x1="148" y1="34" x2="148" y2="54"/><polyline points="143,49 148,55 153,49"/>
    <line x1="84" y1="176" x2="84" y2="156"/><polyline points="79,161 84,155 89,161"/>
    <line x1="116" y1="176" x2="116" y2="156"/><polyline points="111,161 116,155 121,161"/>
    <line x1="148" y1="176" x2="148" y2="156"/><polyline points="143,161 148,155 153,161"/>
  </g>
  <g stroke="#38bdf8" stroke-width="2" stroke-linecap="round">
    <line x1="372" y1="54" x2="372" y2="34"/><polyline points="367,39 372,33 377,39"/>
    <line x1="404" y1="54" x2="404" y2="34"/><polyline points="399,39 404,33 409,39"/>
    <line x1="436" y1="54" x2="436" y2="34"/><polyline points="431,39 436,33 441,39"/>
    <line x1="372" y1="156" x2="372" y2="176"/><polyline points="367,171 372,177 377,171"/>
    <line x1="404" y1="156" x2="404" y2="176"/><polyline points="399,171 404,177 409,171"/>
    <line x1="436" y1="156" x2="436" y2="176"/><polyline points="431,171 436,177 441,171"/>
  </g>
  <rect x="44" y="62" width="432" height="86" rx="18" fill="#0b1622" stroke="url(#hpWall)" stroke-width="3"/>
  <rect x="54" y="72" width="412" height="66" rx="11" fill="url(#vaporCore)" stroke="#f59e0b" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="4 3"/>
  <g stroke="#f8fafc" stroke-width="2" stroke-linecap="round">
    <line x1="110" y1="105" x2="405" y2="105"/>
    <polyline points="200,99 209,105 200,111"/>
    <polyline points="300,99 309,105 300,111"/>
    <polyline points="396,99 406,105 396,111"/>
  </g>
  <text x="260" y="96" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="0.08em">VAPOR FLOW →</text>
  <g stroke="#22d3ee" stroke-width="1.4" stroke-dasharray="5 4" stroke-linecap="round">
    <line x1="396" y1="81" x2="120" y2="81"/>
    <polyline points="128,77 120,81 128,85" stroke-dasharray="none"/>
    <line x1="396" y1="129" x2="120" y2="129"/>
    <polyline points="128,125 120,129 128,133" stroke-dasharray="none"/>
  </g>
  <text x="260" y="123" text-anchor="middle" fill="#67e8f9" font-family="JetBrains Mono, monospace" font-size="9">← CAPILLARY / CONDENSATE RETURN</text>
</svg>`;
}

function renderStiswbSubnav(activeSub) {
  const items = [
    { id: 'overview', href: '/stiswb-conference/', en: 'STISWB Overview', th: 'ภาพรวมงานประชุม' },
    { id: 'proceedings', href: '/stiswb-conference/proceedings/', en: 'Proceedings', th: 'คลัง Proceedings' },
    { id: 'statistics', href: '/stiswb-conference/statistics/', en: 'Statistics', th: 'สถิติบทความ' },
    { id: 'awards', href: '/stiswb-conference/awards-for-hs-stiswb/', en: 'Awards for HS-STISWB', th: 'เกณฑ์รางวัล HS-STISWB' }
  ];
  return `
  <div class="subnav-strip">
    <div class="container subnav-inner">
      ${items
        .map((it) => `<a class="subnav-link${it.id === activeSub ? ' is-active' : ''}" href="${it.href}">${bi(it.en, it.th)}</a>`)
        .join('\n      ')}
    </div>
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
            <li><a href="/">${bi('Home', 'หน้าแรก')}</a></li>
            <li><a href="/about-us/">${bi('About Us', 'เกี่ยวกับสมาคม')}</a></li>
            <li><a href="/assca2026/">ASSCA 2026</a></li>
            <li><a href="/stem-city-boardgame/">${bi('Stem City Boardgame', 'บอร์ดเกมส์ Stem City')}</a></li>
            <li><a href="/membership/">${bi('Membership', 'สมัครสมาชิก')}</a></li>
            <li><a href="/contact-us/">${bi('Contact Us', 'ติดต่อสมาคม')}</a></li>
          </ul>
        </div>

        <div>
          <h4>${bi(ui.footer_stiswb_en, ui.footer_stiswb_th)}</h4>
          <ul class="footer-links">
            <li><a href="${esc(programsData.conferences[0].url)}" target="_blank" rel="noopener">STISWB 2027 ↗</a></li>
            <li><a href="${esc(programsData.conferences[1].url)}" target="_blank" rel="noopener">HS-STISWB 2027 ↗</a></li>
            <li><a href="/stiswb-conference/proceedings/">${bi('Proceedings Archive', 'คลัง Proceedings')}</a></li>
            <li><a href="/stiswb-conference/statistics/">${bi('Accepted Paper Statistics', 'สถิติบทความ STISWB')}</a></li>
            <li><a href="/stiswb-conference/awards-for-hs-stiswb/">${bi('Awards for HS-STISWB', 'เกณฑ์รางวัล HS-STISWB')}</a></li>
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

function buildHomePage() {
  const h = siteData.hero;
  const ah = siteData.about_home;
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
                  <div class="schematic-code">HPA · สทรร · EST. 2022</div>
                  <div class="schematic-title">${bi(s.name_en, s.name_th)}</div>
                </div>
              </div>
            </div>
            ${renderHeatPipeSchematicSvg()}
            <div class="schematic-caption">
              <span class="hot">Evaporator</span>
              <span>Two-Phase Heat Transfer</span>
              <span class="cold">Condenser</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head-row">
          <div style="max-width:780px;">
            <div class="kicker kicker-light">${bi('ABOUT THE ASSOCIATION', 'เกี่ยวกับสมาคม')}</div>
            <h2>${bi('About the Heat Pipe and Heat System Association', 'เกี่ยวกับสมาคมท่อความร้อนและระบบความร้อน')}</h2>
            <p class="section-lead">${bi(ah.intro_en, ah.intro_th)}</p>
          </div>
          <a class="btn btn-outline" href="/about-us/">${bi('Executive Board & Structure →', 'คณะกรรมการและโครงสร้างองค์กร →')}</a>
        </div>

        <h3 style="margin:0 0 14px;font-size:14px;font-family:var(--font-mono);color:var(--copper);text-transform:uppercase;letter-spacing:0.06em;">
          ${bi('Key Objectives', 'วัตถุประสงค์หลัก')}
        </h3>
        <div class="mission-list">
          ${ah.objectives
            .map(
              (o) => `
          <div class="mission-item">
            <span class="mission-num">${esc(o.code)}</span>
            <div>${bi(o.en, o.th)}</div>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head-row">
          <div>
            <div class="kicker kicker-light">${bi('UPCOMING EVENTS', 'กิจกรรมที่กำลังจะจัดขึ้น')}</div>
            <h2>${bi('Upcoming International Conferences', 'งานประชุมวิชาการนานาชาติที่กำลังจะมาถึง')}</h2>
            <p class="section-lead">${bi(
              'Organized by the Heat Pipe and Heat System Association (HPA), Thailand, in collaboration with partner higher education institutions in Thailand and abroad. Each conference has its own dedicated website.',
              'ภายใต้การดำเนินงานของสมาคมท่อความร้อนและระบบความร้อน (Heat Pipe and Heat System Association: HPA) ประเทศไทย ร่วมกับเครือข่ายสถาบันอุดมศึกษาทั้งในและต่างประเทศ โดยแยกเว็บไซต์ของแต่ละงานอย่างชัดเจน'
            )}</p>
          </div>
          <a class="btn btn-outline" href="/stiswb-conference/proceedings/">${bi('Past Proceedings & Statistics →', 'คลัง Proceedings และสถิติ →')}</a>
        </div>
        ${renderConferenceCards()}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('LATEST NEWS', 'ข่าวสารและกิจกรรมล่าสุด')}</div>
          <h2>${bi('Association News & Highlights', 'ข่าวสารและผลงานของสมาคม')}</h2>
        </div>

        <div class="grid-2">
          ${siteData.latest_news
            .map(
              (n) => `
          <article class="card card-hover">
            <div class="card-code card-code-cryo">${bi(n.tag_en, n.tag_th)}</div>
            <h3>${bi(n.title_en, n.title_th)}</h3>
            <p>${bi(n.desc_en, n.desc_th)}</p>
            <div class="card-foot">
              <a class="btn btn-outline" href="${esc(n.href)}"${n.external ? ' target="_blank" rel="noopener"' : ''}>
                ${bi(n.external ? 'Read news ↗' : 'View details →', n.external ? 'อ่านข่าวเพิ่มเติม ↗' : 'ดูรายละเอียด →')}
              </a>
            </div>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'home',
    titleEn: 'Heat Pipe and Heat System Association (HPA), Thailand',
    titleTh: 'สมาคมท่อความร้อนและระบบความร้อน (สทรร) ประเทศไทย',
    descEn: ah.intro_en,
    descTh: ah.intro_th,
    canonicalPath: '/',
    content
  });
}

function buildAboutPage() {
  const c = committeeData;
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('ABOUT US · GOVERNANCE', 'เกี่ยวกับสมาคม · โครงสร้างการบริหาร')}</div>
        <h1>${bi('About Us & Executive Committee', 'เกี่ยวกับสมาคมและคณะกรรมการบริหาร')}</h1>
        <p>${bi(c.structure_en, c.structure_th)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2" style="margin-bottom:28px;">
          <div class="card">
            <div class="card-code">${bi('ROLES & RESPONSIBILITIES', 'บทบาทและหน้าที่ความรับผิดชอบ')}</div>
            <h3>${bi('Executive Board Mandate', 'หน้าที่ของคณะกรรมการบริหาร')}</h3>
            <ul style="margin:10px 0 0;padding-left:20px;color:var(--ink-muted);display:flex;flex-direction:column;gap:8px;">
              ${c.roles.map((r) => `<li>${bi(r.en, r.th)}</li>`).join('\n              ')}
            </ul>
          </div>

          <div class="card">
            <div class="card-code card-code-cryo">${bi('BOARD STRUCTURE & TERM', 'โครงสร้างตำแหน่งและวาระ')}</div>
            <h3>${bi('Key Positions & Term Duration', 'ตำแหน่งหลักและวาระการดำรงตำแหน่ง')}</h3>
            <p style="margin-bottom:14px;">${bi(c.term_en, c.term_th)}</p>
            <div class="pill-list">
              ${c.key_positions.map((p) => `<span class="info-pill">${bi(p.en, p.th)}</span>`).join('\n              ')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="committee" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('EXECUTIVE COMMITTEE MEMBERS', 'รายชื่อคณะกรรมการสมาคม')}</div>
          <h2>${bi('Honorary Members & Executive Board', 'สมาชิกกิตติมศักดิ์และคณะกรรมการบริหาร')}</h2>
        </div>

        <h3 style="margin:0 0 14px;font-size:14px;font-family:var(--font-mono);color:var(--copper);text-transform:uppercase;letter-spacing:0.06em;">
          ${bi('Honorary Members', 'สมาชิกกิตติมศักดิ์')}
        </h3>
        <div class="grid-2" style="margin-bottom:34px;">
          ${c.honorary
            .map(
              (m) => `
          <div class="member-card is-lead">
            <div class="member-role">${bi(m.role_en, m.role_th)}</div>
            <div class="member-name">${esc(m.name)}</div>
          </div>`
            )
            .join('')}
        </div>

        <h3 style="margin:0 0 14px;font-size:14px;font-family:var(--font-mono);color:var(--cryo);text-transform:uppercase;letter-spacing:0.06em;">
          ${bi('Executive Committee Members', 'คณะกรรมการบริหารสมาคม (11 ท่าน)')}
        </h3>
        <div class="committee-grid">
          ${c.board
            .map(
              (m) => `
          <div class="member-card${m.tier === 'lead' ? ' is-lead' : ''}">
            <div class="member-role">${String(m.no).padStart(2, '0')} · ${bi(m.role_en, m.role_th)}</div>
            <div class="member-name">${esc(m.name)}</div>
          </div>`
            )
            .join('')}
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'about',
    titleEn: 'About Us — Heat Pipe and Heat System Association (HPA)',
    titleTh: 'เกี่ยวกับสมาคม — สมาคมท่อความร้อนและระบบความร้อน (สทรร)',
    descEn: c.structure_en,
    descTh: c.structure_th,
    canonicalPath: '/about-us/',
    content
  });
}

function buildStiswbOverviewPage() {
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('CONFERENCE SERIES · ORGANIZED BY HPA', 'การประชุมวิชาการนานาชาติโดยสมาคมฯ')}</div>
        <h1>${bi('STISWB Conference Series', 'งานประชุมวิชาการนานาชาติ STISWB')}</h1>
        <p>${bi(
          'Access the dedicated portals for STISWB 2027 and HS-STISWB 2027, along with historical conference proceedings, accepted paper statistics, and High School award guidelines.',
          'เข้าสู่เว็บไซต์อย่างเป็นทางการของ STISWB 2027 และ HS-STISWB 2027 พร้อมคลังเอกสาร Proceedings ย้อนหลัง สถิติบทความ และเกณฑ์การตัดสินรางวัลระดับมัธยมปลาย'
        )}</p>
      </div>
    </section>
    ${renderStiswbSubnav('overview')}

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('2027 PORTALS', 'เว็บไซต์งานประชุมปี 2027')}</div>
          <h2>${bi('Official 2027 Conference Websites', 'เว็บไซต์งานประชุมวิชาการประจำปี 2027')}</h2>
        </div>
        ${renderConferenceCards()}
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('ARCHIVE & GUIDELINES', 'คลังข้อมูลและเกณฑ์วิชาการ')}</div>
          <h2>${bi('Proceedings, Statistics & Award Criteria', 'คลังเอกสาร สถิติ และเกณฑ์รางวัล')}</h2>
        </div>
        <div class="grid-3">
          <article class="card card-hover">
            <div class="card-code">ARCHIVE · 2009–2026</div>
            <h3>${bi('Conference Proceedings', 'คลังเอกสาร Proceedings')}</h3>
            <p>${bi('Browse and download past STISWB (I–XVII) and HS-STISWB (1st–2nd) conference proceedings.', 'ค้นหาและดาวน์โหลดเอกสารสืบเนื่องการประชุม STISWB และ HS-STISWB ย้อนหลังครบทุกปี')}</p>
            <div class="card-foot">
              <a class="btn btn-outline" href="/stiswb-conference/proceedings/">${bi('Open Proceedings →', 'เปิดคลัง Proceedings →')}</a>
            </div>
          </article>

          <article class="card card-hover">
            <div class="card-code card-code-cryo">DATA · 17 EDITIONS</div>
            <h3>${bi('Accepted Paper Statistics', 'สถิติบทความที่ได้รับการตอบรับ')}</h3>
            <p>${bi('Annual record of accepted papers from STISWB I (Khon Kaen, 2009) through STISWB XVIII (Tsukuba, 2026).', 'สรุปจำนวนบทความที่ได้รับการตอบรับตั้งแต่ STISWB ครั้งที่ 1 (2009) จนถึงปัจจุบัน')}</p>
            <div class="card-foot">
              <a class="btn btn-outline" href="/stiswb-conference/statistics/">${bi('View Statistics →', 'ดูสถิติบทความ →')}</a>
            </div>
          </article>

          <article class="card card-hover">
            <div class="card-code">HIGH SCHOOL AWARDS</div>
            <h3>${bi('Awards for HS-STISWB', 'เกณฑ์การตัดสินรางวัล HS-STISWB')}</h3>
            <p>${bi('Peer-review scoring criteria, Gold/Silver/Bronze medal thresholds, and HS-STISWB award policies.', 'เกณฑ์การให้คะแนนโดยผู้ทรงคุณวุฒิ ระดับเหรียญทอง/เงิน/ทองแดง และนโยบายการมอบรางวัล')}</p>
            <div class="card-foot">
              <a class="btn btn-outline" href="/stiswb-conference/awards-for-hs-stiswb/">${bi('Read Guidelines →', 'อ่านเกณฑ์การตัดสิน →')}</a>
            </div>
          </article>
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'stiswb',
    titleEn: 'STISWB Conference — HPA Thailand',
    titleTh: 'งานประชุมวิชาการ STISWB — สทรร',
    descEn: 'Official hub for STISWB and HS-STISWB conferences, proceedings archive, paper statistics, and award guidelines.',
    descTh: 'ศูนย์รวมข้อมูลงานประชุม STISWB และ HS-STISWB คลัง Proceedings สถิติบทความ และเกณฑ์รางวัล',
    canonicalPath: '/stiswb-conference/',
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
      const searchStr = `${r.series} ${r.edition} ${r.year} ${r.venue} ${r.host}`;
      let actionHtml = `<span class="badge badge-archive">${bi('Not linked', 'ยังไม่มีไฟล์')}</span>`;
      if (r.url) {
        const labelEn = r.status === 'upcoming' ? '2027 Website ↗' : 'Download PDF ↗';
        const labelTh = r.status === 'upcoming' ? 'เปิดเว็บ 2027 ↗' : 'ดาวน์โหลด PDF ↗';
        actionHtml = `<a class="btn ${r.status === 'upcoming' ? 'btn-cryo' : 'btn-outline'}" style="padding:7px 12px;font-size:13px;" href="${esc(r.url)}" target="_blank" rel="noopener">${bi(labelEn, labelTh)}</a>`;
      }
      const badge =
        r.status === 'upcoming'
          ? `<span class="badge badge-upcoming">${bi('Upcoming', 'กำลังจัดงาน')}</span>`
          : `<span class="badge badge-series">${esc(r.series)}</span>`;

      return `
            <tr data-archive-row data-series="${esc(r.series)}" data-search="${esc(searchStr)}">
              <td style="font-family:var(--font-mono);font-weight:600;white-space:nowrap;">${esc(r.year)}</td>
              <td style="white-space:nowrap;">${badge}</td>
              <td style="font-weight:700;color:var(--navy-950);white-space:nowrap;">
                ${esc(r.edition)}
                <div style="font-size:12px;font-weight:500;color:var(--ink-soft);">${esc(r.date)}</div>
              </td>
              <td>
                <div style="font-weight:600;color:var(--ink);">${esc(r.venue)}</div>
                <div style="font-size:12.5px;color:var(--ink-soft);">${bi('Host: ', 'เจ้าภาพ: ')}${esc(r.host)}</div>
              </td>
              <td style="text-align:right;">${actionHtml}</td>
            </tr>`;
    })
    .join('');

  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('STISWB ARCHIVE · 2009–2027', 'คลังเอกสารสืบเนื่อง · 2009–2027')}</div>
        <h1>${bi('Conference Proceedings', 'คลังเอกสารสืบเนื่อง (Proceedings)')}</h1>
        <p>${bi(proceedingsData.note_en, proceedingsData.note_th)}</p>
      </div>
    </section>
    ${renderStiswbSubnav('proceedings')}

    <section class="section">
      <div class="container">
        <div class="archive-controls">
          <input id="archiveSearch" class="search-input" type="search" placeholder="Search year, edition, city, or host university..." aria-label="Search conference proceedings">
          <div class="filter-tabs" role="group" aria-label="Filter by series">
            <button type="button" class="filter-tab is-active" data-series-filter="all">${bi('All', 'ทั้งหมด')} (${allRows.length})</button>
            <button type="button" class="filter-tab" data-series-filter="STISWB">STISWB (${proceedingsData.stiswb.length})</button>
            <button type="button" class="filter-tab" data-series-filter="HS-STISWB">HS-STISWB (${proceedingsData.hs_stiswb.length})</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="archive-table">
            <thead>
              <tr>
                <th>${bi('Year', 'ปี')}</th>
                <th>${bi('Series', 'ชุดงาน')}</th>
                <th>${bi('Edition & Date', 'ครั้งที่ / วันที่')}</th>
                <th>${bi('Venue & Host', 'สถานที่และเจ้าภาพ')}</th>
                <th style="text-align:right;">${bi('Proceedings', 'ไฟล์เอกสาร')}</th>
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
    titleEn: 'Conference Proceedings — HPA Thailand',
    titleTh: 'คลังเอกสาร Proceedings — สทรร',
    descEn: proceedingsData.note_en,
    descTh: proceedingsData.note_th,
    canonicalPath: '/stiswb-conference/proceedings/',
    content
  });
}

function buildStatisticsPage() {
  const stats = proceedingsData.stiswb.filter((r) => r.year <= 2026).slice().reverse();
  const completed = stats.filter((r) => typeof r.papers === 'number');
  const totalPapers = completed.reduce((sum, r) => sum + r.papers, 0);
  const maxPapers = Math.max(...completed.map((r) => r.papers));

  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('STISWB STATISTICS · 2009–2026', 'สถิติการประชุม STISWB · 2009–2026')}</div>
        <h1>${bi('Summary of Accepted Papers by Year', 'สรุปจำนวนบทความที่ได้รับการตอบรับรายปี')}</h1>
        <p>${bi(
          'Historical record of accepted papers across the STISWB International Conference series from 2009 to 2026.',
          'ข้อมูลสถิติจำนวนบทความที่ได้รับการตอบรับในการประชุมวิชาการนานาชาติ STISWB ตั้งแต่ปี 2009 ถึง 2026'
        )}</p>
      </div>
    </section>
    ${renderStiswbSubnav('statistics')}

    <section class="section">
      <div class="container">
        <div class="grid-3" style="margin-bottom:30px;">
          <div class="card">
            <div class="card-code">${bi('TOTAL ACCEPTED PAPERS', 'จำนวนบทความสะสม')}</div>
            <div style="font-family:var(--font-mono);font-size:34px;font-weight:700;color:var(--navy-950);">${totalPapers.toLocaleString()}</div>
            <p style="margin-top:6px;">${bi('Across STISWB I (2009) – STISWB XVII (2025)', 'รวมตั้งแต่ STISWB ครั้งที่ 1 (2009) ถึงครั้งที่ 17 (2025)')}</p>
          </div>
          <div class="card">
            <div class="card-code card-code-cryo">${bi('PEAK EDITION', 'ปีที่มีบทความสูงสุด')}</div>
            <div style="font-family:var(--font-mono);font-size:34px;font-weight:700;color:var(--navy-950);">${maxPapers}</div>
            <p style="margin-top:6px;">${bi('STISWB XI · Malaysia–Singapore (2019)', 'STISWB ครั้งที่ 11 · มาเลเซีย–สิงคโปร์ (2019)')}</p>
          </div>
          <div class="card">
            <div class="card-code">${bi('CONFERENCE HISTORY', 'ความต่อเนื่องของงานประชุม')}</div>
            <div style="font-family:var(--font-mono);font-size:34px;font-weight:700;color:var(--navy-950);">18+</div>
            <p style="margin-top:6px;">${bi('Annual editions across Southeast & East Asia', 'จัดต่อเนื่องทุกปีในภูมิภาคเอเชียตะวันออกเฉียงใต้และเอเชียตะวันออก')}</p>
          </div>
        </div>

        <div class="stat-list">
          ${stats
            .map((r) => {
              const pct = typeof r.papers === 'number' ? Math.max(4, Math.round((r.papers / maxPapers) * 100)) : 0;
              const numLabel =
                typeof r.papers === 'number'
                  ? `${r.papers} ${bi('papers', 'บทความ')}`
                  : `<span style="color:var(--ink-soft);font-size:12px;">${bi('In process', 'กำลังสรุปผล')}</span>`;
              const note = r.papers_note && typeof r.papers === 'number' ? ` · ${r.papers_note}` : '';
              return `
          <div class="stat-row">
            <div class="stat-label">
              <strong>${esc(r.edition)} (${esc(r.year)})</strong>
              <span>${esc(r.venue)}${esc(note)}</span>
            </div>
            <div class="stat-track">
              ${pct > 0 ? `<div class="stat-fill" style="width:${pct}%"></div>` : ''}
            </div>
            <div class="stat-num">${numLabel}</div>
          </div>`;
            })
            .join('')}
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'stiswb',
    titleEn: 'STISWB Accepted Paper Statistics — HPA Thailand',
    titleTh: 'สถิติบทความ STISWB — สทรร',
    descEn: 'Summary of accepted papers by year for the STISWB conference series (2009–2026).',
    descTh: 'สรุปสถิติจำนวนบทความที่ได้รับการตอบรับในงานประชุม STISWB ตั้งแต่ปี 2009–2026',
    canonicalPath: '/stiswb-conference/statistics/',
    content
  });
}

function buildHsAwardsPage() {
  const aw = programsData.hs_awards;
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('HS-STISWB · BEST PAPER AWARDS', 'เกณฑ์การพิจารณารางวัล HS-STISWB')}</div>
        <h1>${bi('Awards for High School STISWB (HS-STISWB)', 'เกณฑ์การตัดสินรางวัลสำหรับนักเรียนมัธยมปลาย (HS-STISWB)')}</h1>
        <p>${bi(aw.intro_en, aw.intro_th)}</p>
      </div>
    </section>
    ${renderStiswbSubnav('awards')}

    <section class="section">
      <div class="container">
        <div class="vision-box">
          <div class="card-code">${bi('1. SCORING SYSTEM & PEER REVIEW CRITERIA', '1. ระบบการให้คะแนนโดยผู้ทรงคุณวุฒิ')}</div>
          <p>${bi(aw.scoring_en, aw.scoring_th)}</p>
        </div>

        <div class="section-head">
          <div class="kicker kicker-light">${bi('2. AWARD CLASSIFICATION', '2. ระดับรางวัลตามเกณฑ์คะแนน')}</div>
          <h2>${bi('Medal Thresholds (Final Weighted Score)', 'เกณฑ์รางวัลเหรียญทอง เงิน และทองแดง')}</h2>
        </div>

        <div class="grid-3" style="margin-bottom:44px;">
          ${aw.medals
            .map(
              (m) => `
          <div class="medal-card tier-${esc(m.tier)}">
            <div class="card-code">${esc(m.tier.toUpperCase())}</div>
            <h3 style="margin:0;font-size:19px;color:var(--navy-950);">${bi(m.label_en, m.label_th)}</h3>
            <div class="medal-score">${esc(m.score)}</div>
          </div>`
            )
            .join('')}
        </div>

        <div class="grid-2">
          <div class="card">
            <div class="card-code card-code-cryo">${bi('3. SPECIAL RECOGNITION', '3. รางวัลพิเศษจากคณะกรรมการ')}</div>
            <h3>${bi('Special & Committee Awards', 'รางวัลพิเศษและเกียรติคุณเพิ่มเติม')}</h3>
            <p style="margin-bottom:12px;">${bi(
              'The HS-STISWB Organizing Committee may grant Special Awards (such as Honorable Mentions or Outstanding Contribution Awards) considering:',
              'คณะกรรมการจัดงาน HS-STISWB อาจพิจารณามอบรางวัลพิเศษเพิ่มเติม (เช่น รางวัลชมเชยหรือรางวัลผลงานดีเด่น) โดยพิจารณาจาก:'
            )}</p>
            <ul style="margin:0;padding-left:20px;color:var(--ink-muted);display:flex;flex-direction:column;gap:8px;">
              ${aw.special_criteria.map((c) => `<li>${bi(c.en, c.th)}</li>`).join('\n              ')}
            </ul>
          </div>

          <div class="card">
            <div class="card-code">${bi('4. AWARD POLICY', '4. นโยบายการตัดสินรางวัล')}</div>
            <h3>${bi('Evaluation Integrity & Rules', 'หลักเกณฑ์และเงื่อนไขการรับรางวัล')}</h3>
            <div style="display:flex;flex-direction:column;gap:14px;margin-top:8px;">
              ${aw.policies
                .map(
                  (p) => `
              <div>
                <div style="font-weight:700;color:var(--navy-950);margin-bottom:3px;">${bi(p.title_en, p.title_th)}</div>
                <p>${bi(p.desc_en, p.desc_th)}</p>
              </div>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'stiswb',
    titleEn: 'Awards for HS-STISWB — HPA Thailand',
    titleTh: 'เกณฑ์การตัดสินรางวัล HS-STISWB — สทรร',
    descEn: aw.intro_en,
    descTh: aw.intro_th,
    canonicalPath: '/stiswb-conference/awards-for-hs-stiswb/',
    content
  });
}

function buildAsscaPage() {
  const a = programsData.assca2026;
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('ANNOUNCEMENT · TEAM THAILAND · FEB 2026', 'ประกาศโครงการนานาชาติ · ทีมประเทศไทย')}</div>
        <h1>${bi(a.title_en, a.title_th)}</h1>
        <p>${bi(a.lead_en, a.lead_th)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-3" style="margin-bottom:32px;">
          ${a.facts
            .map(
              (f) => `
          <div class="card">
            <div class="card-code card-code-cryo">${bi(f.label_en, f.label_th)}</div>
            <div style="font-weight:700;color:var(--navy-950);font-size:16px;line-height:1.45;">${bi(f.value_en, f.value_th)}</div>
          </div>`
            )
            .join('')}
        </div>

        <div class="grid-2" style="margin-bottom:28px;">
          <div class="card">
            <div class="card-code">${bi('PROGRAM OVERVIEW', 'ภาพรวมหลักสูตร')}</div>
            <h3>${bi('Superconductivity & Cryogenics for Accelerators', 'ตัวนำยิ่งยวดและความเย็นยิ่งยวดสำหรับเครื่องเร่งอนุภาค')}</h3>
            <p style="margin-bottom:16px;">${bi(a.overview_en, a.overview_th)}</p>
            <div class="mission-list" style="grid-template-columns:1fr;">
              ${a.topics
                .map(
                  (t) => `
              <div class="mission-item">
                <span class="mission-num">${esc(t.code)}</span>
                <div style="font-weight:600;color:var(--navy-950);">${bi(t.en, t.th)}</div>
              </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="card">
            <div class="card-code card-code-cryo">${bi('NATIONAL PARTICIPATION · TEAM THAILAND', 'ความร่วมมือระดับประเทศ · ทีมไทย')}</div>
            <h3>${bi('Participating Thai Institutions', 'สถาบันและหน่วยงานไทยที่เข้าร่วม')}</h3>
            <p style="margin-bottom:16px;">${bi(a.institutions_intro_en, a.institutions_intro_th)}</p>
            <ul style="margin:0 0 20px;padding-left:20px;color:var(--navy-950);font-weight:600;display:flex;flex-direction:column;gap:8px;">
              ${a.institutions.map((inst) => `<li>${bi(inst.en, inst.th)}</li>`).join('\n              ')}
            </ul>
            <div style="padding-top:16px;border-top:1px solid var(--line);">
              <div class="card-code">${bi('OBJECTIVES', 'วัตถุประสงค์')}</div>
              <p>${bi(a.objectives_en, a.objectives_th)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'assca',
    titleEn: 'ASSCA 2026 — Thai Delegation | HPA Thailand',
    titleTh: 'ASSCA 2026 — คณะผู้แทนประเทศไทย | สทรร',
    descEn: a.lead_en,
    descTh: a.lead_th,
    canonicalPath: '/assca2026/',
    content
  });
}

function buildStemCityPage() {
  const sc = programsData.stem_city;
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('STEM EDUCATION OUTREACH', 'สื่อการเรียนรู้สะเต็มศึกษา')}</div>
        <h1>${bi(sc.title_en, sc.title_th)}</h1>
        <p>${bi(sc.desc_en, sc.desc_th)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div class="kicker kicker-light">${bi('DOWNLOADABLE RESOURCES', 'เอกสารและคู่มือดาวน์โหลด')}</div>
          <h2>${bi('Game Manual & Card Guide', 'คู่มือการเล่นและคำอธิบายการ์ด Stem City')}</h2>
        </div>

        <div class="grid-2">
          ${sc.downloads
            .map(
              (d) => `
          <article class="card card-hover">
            <div class="card-code">${esc(d.code)}</div>
            <h3>${bi(d.title_en, d.title_th)}</h3>
            <p>${bi(d.desc_en, d.desc_th)}</p>
            <div class="card-foot">
              <a class="btn btn-primary" href="${esc(d.url)}" target="_blank" rel="noopener">
                ${bi('Download PDF ↗', 'ดาวน์โหลดเอกสาร ↗')}
              </a>
            </div>
          </article>`
            )
            .join('')}
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'boardgame',
    titleEn: 'Stem City Boardgame — HPA Thailand',
    titleTh: 'บอร์ดเกมส์ Stem City — สทรร',
    descEn: sc.desc_en,
    descTh: sc.desc_th,
    canonicalPath: '/stem-city-boardgame/',
    content
  });
}

function buildMembershipPage() {
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('HPA MEMBERSHIP', 'สมาชิกสมาคม สทรร')}</div>
        <h1>${bi('Membership', 'การสมัครสมาชิกสมาคม')}</h1>
        <p>${bi(
          'Online membership registration details are scheduled for the final phase of this website update.',
          'รายละเอียดและระบบสมัครสมาชิกออนไลน์จะจัดทำเพิ่มเติมในเฟสสุดท้ายของการปรับปรุงเว็บไซต์'
        )}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="notice-box">
          <h3>${bi('Membership Registration — Coming in Final Phase', 'ระบบสมัครสมาชิก — กำลังจัดทำในเฟสสุดท้าย')}</h3>
          <p>${bi(
            'For membership inquiries in the meantime, please contact the Heat Pipe and Heat System Association via email or WhatsApp.',
            'ระหว่างนี้หากต้องการสอบถามข้อมูลการสมัครสมาชิก สามารถติดต่อสมาคมท่อความร้อนและระบบความร้อนได้ทางอีเมลหรือ WhatsApp'
          )}</p>
          <div style="margin-top:16px;">
            <a class="btn btn-cryo" href="/contact-us/">${bi('Contact HPA →', 'ติดต่อสมาคม →')}</a>
          </div>
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'membership',
    titleEn: 'Membership — HPA Thailand',
    titleTh: 'สมัครสมาชิก — สทรร',
    descEn: 'Membership information for the Heat Pipe and Heat System Association (HPA), Thailand.',
    descTh: 'ข้อมูลการสมัครสมาชิกสมาคมท่อความร้อนและระบบความร้อน (สทรร)',
    canonicalPath: '/membership/',
    content
  });
}

function buildContactPage() {
  const s = siteData.site;
  const content = `
    <section class="page-banner">
      <div class="container">
        <div class="kicker">${bi('CONTACT US · CHIANG MAI, THAILAND', 'ติดต่อสมาคม · เชียงใหม่ ประเทศไทย')}</div>
        <h1>${bi('Contact Us', 'ติดต่อสมาคมท่อความร้อนและระบบความร้อน')}</h1>
        <p>${bi(s.name_full_en, s.name_full_th)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-3">
          <div class="card">
            <div class="card-code">ADDRESS</div>
            <h3>${bi('Association Address', 'ที่อยู่สำนักงานใหญ่')}</h3>
            <p style="margin-bottom:14px;">${bi(s.address_en, s.address_th)}</p>
            <div class="card-foot">
              <a class="btn btn-outline" href="${esc(s.maps_url)}" target="_blank" rel="noopener">${bi('Open in Google Maps ↗', 'เปิดใน Google Maps ↗')}</a>
            </div>
          </div>

          <div class="card">
            <div class="card-code card-code-cryo">EMAIL</div>
            <h3>${bi('Email', 'อีเมล')}</h3>
            <p style="margin-bottom:14px;">${esc(s.email)}</p>
            <div class="card-foot">
              <a class="btn btn-primary" href="mailto:${esc(s.email)}">${bi('Send Email', 'ส่งอีเมล')}</a>
            </div>
          </div>

          <div class="card">
            <div class="card-code">WHATSAPP</div>
            <h3>${bi('WhatsApp', 'WhatsApp')}</h3>
            <p style="margin-bottom:14px;">${esc(s.whatsapp)}</p>
            <div class="card-foot">
              <a class="btn btn-cryo" href="https://wa.me/${esc(s.whatsapp_digits)}" target="_blank" rel="noopener">${bi('Message on WhatsApp ↗', 'ติดต่อทาง WhatsApp ↗')}</a>
            </div>
          </div>
        </div>
      </div>
    </section>`;

  return renderLayout({
    activeNav: 'contact',
    titleEn: 'Contact Us — HPA Thailand',
    titleTh: 'ติดต่อสมาคม — สทรร',
    descEn: `Contact Heat Pipe and Heat System Association (HPA), Chiang Mai, Thailand. Email: ${s.email}`,
    descTh: `ติดต่อสมาคมท่อความร้อนและระบบความร้อน (สทรร) เชียงใหม่ อีเมล ${s.email}`,
    canonicalPath: '/contact-us/',
    content
  });
}

function writePage(relPath, html) {
  const fullPath = path.join(DIST_DIR, relPath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, html, 'utf8');
}

function build() {
  if (fs.existsSync(DIST_DIR)) fs.rmSync(DIST_DIR, { recursive: true, force: true });
  ensureDir(DIST_DIR);
  copyDir(ASSETS_DIR, path.join(DIST_DIR, 'assets'));

  const pages = [
    ['index.html', buildHomePage(), '/'],
    ['about-us/index.html', buildAboutPage(), '/about-us/'],
    ['stiswb-conference/index.html', buildStiswbOverviewPage(), '/stiswb-conference/'],
    ['stiswb-conference/proceedings/index.html', buildProceedingsPage(), '/stiswb-conference/proceedings/'],
    ['stiswb-conference/statistics/index.html', buildStatisticsPage(), '/stiswb-conference/statistics/'],
    ['stiswb-conference/awards-for-hs-stiswb/index.html', buildHsAwardsPage(), '/stiswb-conference/awards-for-hs-stiswb/'],
    ['assca2026/index.html', buildAsscaPage(), '/assca2026/'],
    ['stem-city-boardgame/index.html', buildStemCityPage(), '/stem-city-boardgame/'],
    ['membership/index.html', buildMembershipPage(), '/membership/'],
    ['contact-us/index.html', buildContactPage(), '/contact-us/']
  ];

  for (const [relPath, html] of pages) writePage(relPath, html);

  const redirects = [
    '# Preserve all legacy heatpipethailand.org URLs',
    '/home / 301',
    '/about /about-us/ 301',
    '/contact /contact-us/ 301',
    '/stiswb-conference/stiswb-conference /stiswb-conference/ 301',
    '/high-school-stiswb /stiswb-conference/#hs-stiswb 301',
    '/stiswb-conference/high-school-stiswb /stiswb-conference/#hs-stiswb 301',
    '/stiswb-conference/registration /stiswb-conference/ 301',
    '/registration /membership/ 301',
    '/sakura-program / 301',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(DIST_DIR, '_redirects'), redirects, 'utf8');

  const baseUrl = siteData.site.base_url;
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([, , urlPath]) => `  <url><loc>${baseUrl}${urlPath}</loc></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`, 'utf8');

  console.log(`Built ${pages.length} bilingual pages faithfully matching original heatpipethailand.org`);
}

build();
