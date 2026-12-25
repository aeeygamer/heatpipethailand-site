'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Map } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { FLAGSHIP_2027 } from '@/data/shared';

export default function SitemapPage() {
  const { lang, t } = useLanguage();
  const isTh = lang === 'th';

  const sections = [
    {
      title: isTh ? 'หน้าหลักและข้อมูลสมาคม' : 'Main & Association Pages',
      links: [
        { href: '/', label: t.nav.home, desc: isTh ? 'หน้าแรก ข่าวสาร และท่อความร้อน 5 รูปแบบ' : 'Landing page, 5-type heat pipe showcase & mission' },
        { href: '/about-us/', label: t.nav.about, desc: isTh ? 'บทบาทหน้าที่ โครงสร้าง และคณะกรรมการบริหาร' : 'Governance hierarchy, Honorary Members & 11 Executive Board members' },
        { href: '/technologies/', label: t.nav.technologies, desc: isTh ? 'ท่อความร้อนคืออะไร และเทคโนโลยี 6 รูปแบบ (HP, TS, LHP, LTS, PHP, VC)' : 'What is a heat pipe & interactive 6-technology guide (HP, TS, LHP, LTS, PHP, VC)' },
        { href: '/activities/', label: t.nav.activities, desc: isTh ? 'รวมผลงานที่ผ่านมา ASSCA 2026, Stem City, IHPC&S และ Sakura' : 'Unified past activities hub (ASSCA 2026, Stem City, IHPC&S, Sakura)' },
        { href: '/stem-city-boardgame/', label: t.nav.boardgame, desc: isTh ? 'คู่มือ PDF และคลังภาพการทดลองใช้ในห้องเรียน' : 'Downloadable PDF manuals & 23 classroom pilot photos' },
        { href: '/assca2026/', label: t.nav.assca, desc: isTh ? 'คณะผู้แทนไทยใน ASSCA 2026 เกาหลีใต้' : 'Team Thailand delegation at Korea University (Sejong Campus)' },
        { href: '/membership/', label: t.nav.membership, desc: isTh ? 'ประเภทสมาชิกและช่องทางติดต่อนายทะเบียน' : 'Membership categories & upcoming online registration' },
        { href: '/sakura-program/', label: t.footer.sakuraLink, desc: isTh ? 'โครงการแลกเปลี่ยนวิทยาศาสตร์ Sakura' : 'Sakura Science Exchange Program announcements' },
        { href: '/contact-us/', label: t.nav.contact, desc: isTh ? 'ที่อยู่สำนักงานใหญ่ อีเมล WhatsApp และแผนที่' : 'Chiang Mai HQ, email, WhatsApp & embedded Google Map' },
      ],
    },
    {
      title: isTh ? 'ศูนย์กลางงานประชุม STISWB' : 'STISWB Conference Hub',
      links: [
        { href: '/stiswb-conference/', label: t.nav.stiswbSub.overview.label, desc: t.nav.stiswbSub.overview.desc },
        { href: '/stiswb-conference/high-school-stiswb/', label: t.nav.stiswbSub.highSchool.label, desc: t.nav.stiswbSub.highSchool.desc },
        { href: '/stiswb-conference/proceedings/', label: t.nav.stiswbSub.proceedings.label, desc: t.nav.stiswbSub.proceedings.desc },
        { href: '/stiswb-conference/statistics/', label: t.nav.stiswbSub.statistics.label, desc: t.nav.stiswbSub.statistics.desc },
        { href: '/stiswb-conference/awards-for-hs-stiswb/', label: t.nav.stiswbSub.awards.label, desc: t.nav.stiswbSub.awards.desc },
        { href: '/stiswb-conference/registration/', label: t.nav.stiswbSub.registration.label, desc: t.nav.stiswbSub.registration.desc },
      ],
    },
    {
      title: isTh ? 'คลังข้อมูลย้อนหลัง (STISWB 2026 & 2025)' : 'Historical Archives (STISWB 2026 & 2025)',
      links: [
        {
          href: '/archive/stiswb-2026/',
          label: isTh ? 'คลังข้อมูล STISWB 2026 (สึคุบะ ญี่ปุ่น)' : 'STISWB 2026 Full Archive (Tsukuba, Japan)',
          desc: isTh ? 'กำหนดการ 4 วัน, สถานที่ Epochal, เอกสาร, แพ็กเกจ และคณะกรรมการปี 2026' : 'Complete 2026 schedule, Epochal venue, downloads, poster & committees',
        },
        {
          href: '/archive/stiswb-2025/registration/',
          label: isTh ? 'การลงทะเบียน STISWB 2025 (Archive)' : 'STISWB 2025 Registration (Archive)',
          desc: isTh ? 'ค่าลงทะเบียน โรงแรม และรถรับ–ส่งสนามบิน (ไต้หวัน)' : 'Archived 2025 Taiwan fee, hotel & airport shuttle guide',
        },
        {
          href: '/archive/stiswb-2025/conference-program/',
          label: isTh ? 'กำหนดการประชุม STISWB 2025 (Archive)' : 'STISWB 2025 Conference Program (Archive)',
          desc: isTh ? 'กำหนดการ 4 วัน PDF และคู่มือโรงแรม/ย่านซีเหมินติง' : '4-day program, schedule PDF & Tao Garden / Ximending guide',
        },
      ],
    },
  ];

  return (
    <div>
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Map className="h-4 w-4" />
            {isTh ? 'โครงสร้างเว็บไซต์ทั้งหมด' : 'SITE DIRECTORY'}
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.footer.sitemapLink}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {isTh
              ? 'รวมทุกลิงก์หน้าเว็บของสมาคมท่อความร้อนและระบบความร้อน (HPA) ประเทศไทย และพอร์ทัลงานประชุม STISWB 2027'
              : 'Complete index of all migrated HPA Thailand pages, archives, and live 2027 STISWB conference portals.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* External Live 2027 Portals */}
        <div className="mb-10 grid gap-4 md:grid-cols-2">
          <a
            href={FLAGSHIP_2027.stiswb.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl border-l-4 border-l-orange-500 p-5"
          >
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
                EXTERNAL LIVE PORTAL · 2027
              </div>
              <div className="mt-1 font-display text-lg font-bold text-slate-900">STISWB 2027 — stiswb.org</div>
              <div className="text-xs text-slate-600">{FLAGSHIP_2027.stiswb.venueEn} · {FLAGSHIP_2027.stiswb.datesEn}</div>
            </div>
            <ExternalLink className="h-5 w-5 shrink-0 text-orange-600" />
          </a>

          <a
            href={FLAGSHIP_2027.hsStiswb.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl border-l-4 border-l-sky-600 p-5"
          >
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                EXTERNAL LIVE PORTAL · 2027
              </div>
              <div className="mt-1 font-display text-lg font-bold text-slate-900">HS-STISWB 2027 — hs.stiswb.org</div>
              <div className="text-xs text-slate-600">{FLAGSHIP_2027.hsStiswb.venueEn} · {FLAGSHIP_2027.hsStiswb.datesEn}</div>
            </div>
            <ExternalLink className="h-5 w-5 shrink-0 text-sky-700" />
          </a>
        </div>

        <div className="space-y-10">
          {sections.map((sec) => (
            <div key={sec.title}>
              <h2 className="font-display text-xl font-bold text-slate-900">{sec.title}</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sec.links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-bold text-slate-900 group-hover:text-sky-700">
                          {item.label}
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-600" />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                    <div className="mt-3 font-mono-tech text-[11px] text-slate-400">{item.href}</div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
