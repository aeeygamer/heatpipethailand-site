'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  BarChart3,
  Puzzle,
  Atom,
  Globe2,
  Thermometer,
  Users,
  Flame,
  Network,
  GraduationCap,
  Camera,
  Ticket,
  Send,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { FLAGSHIP_2027 } from '@/data/shared';
import { PhotoGallery } from '@/components/PhotoGallery';
import { BRAND_MEDIA, HOME_GALLERY } from '@/data/media';

export default function HomePage() {
  const { lang, t } = useLanguage();
  const isTh = lang === 'th';

  const missionPillars = [
    {
      icon: Flame,
      accentTop: 'from-sky-500 to-cyan-500',
      iconBg: 'bg-sky-100 text-sky-700',
      tag: isTh ? 'การวิจัยและนวัตกรรม' : 'RESEARCH & INNOVATION',
      title: isTh ? 'ศาสตร์ท่อความร้อนและระบบพลังงาน' : 'Heat Pipe & Thermal Systems',
      desc: isTh
        ? 'ส่งเสริมการวิจัย พัฒนา และการประยุกต์ใช้เทคโนโลยีท่อความร้อน การจัดการพลังงาน และวิศวกรรมควบคุมอย่างยั่งยืน'
        : 'Advancing research, development, and engineering applications in heat pipes, thermal management, and energy systems.',
    },
    {
      icon: Network,
      accentTop: 'from-indigo-500 to-violet-500',
      iconBg: 'bg-indigo-100 text-indigo-700',
      tag: isTh ? 'เครือข่ายวิชาการและอุตสาหกรรม' : 'GLOBAL & INDUSTRY HUB',
      title: isTh ? 'เชื่อมโยง 19 สถาบันพันธมิตรไทย–นานาชาติ' : '19 Thai & International Partners',
      desc: isTh
        ? 'ศูนย์กลางความร่วมมือระหว่างมหาวิทยาลัย นักวิจัย วิศวกร และภาคอุตสาหกรรม พร้อมจัดอบรมและประชุมวิชาการ'
        : 'Connecting universities, researchers, engineers, and industry through technical workshops and international exchange.',
    },
    {
      icon: GraduationCap,
      accentTop: 'from-orange-500 to-rose-500',
      iconBg: 'bg-orange-100 text-orange-700',
      tag: isTh ? 'เยาวชนและสะเต็มศึกษา' : 'YOUTH & STEM OUTREACH',
      title: isTh ? 'พัฒนาบุคลากรและนักวิจัยรุ่นใหม่' : 'Nurturing Next-Gen Talent',
      desc: isTh
        ? 'ผลักดันนักศึกษาและนักเรียนไทยสู่เวทีนานาชาติผ่านโครงการ ASSCA, Sakura Exchange และสื่อการเรียนรู้ STEM City'
        : 'Empowering students and young researchers through ASSCA, Sakura Science exchange, and classroom STEM outreach.',
    },
  ];

  return (
    <div>
      {/* 1b. STISWB 2027 — slim band so the upcoming conference is visible near the top */}
      <section aria-label="STISWB 2027" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p className="text-sm text-slate-700">
            <span className="font-semibold text-slate-900">STISWB 2027 &amp; HS-STISWB 2027</span>
            <span className="block sm:inline">
              <span className="hidden text-slate-300 sm:mx-2 sm:inline" aria-hidden="true">·</span>
              <span className="whitespace-nowrap">{lang === 'th' ? FLAGSHIP_2027.stiswb.datesTh : FLAGSHIP_2027.stiswb.datesEn}</span>
              <span className="text-slate-300" aria-hidden="true"> · </span>
              {lang === 'th' ? FLAGSHIP_2027.stiswb.venueTh : FLAGSHIP_2027.stiswb.venueEn}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={FLAGSHIP_2027.stiswb.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-sky-800">
              stiswb.org
            </a>
            <a href={FLAGSHIP_2027.hsStiswb.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-800 hover:border-sky-600 hover:text-sky-800">
              hs.stiswb.org
            </a>
          </div>
        </div>
      </section>

      {/* 1. VISUAL-FIRST SPLIT 50/50 EDITORIAL HERO (Real HPA International Photography) */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-white via-sky-50/40 to-orange-50/35">
        <div className="h-1 w-full thermal-bar" aria-hidden="true" />

        {/* Subtle Luminous Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-sky-400/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-8 h-96 w-96 rounded-full bg-orange-400/12 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* LEFT COLUMN: Clean Crest + Bold Association Title + 1-Line Tagline + 2 Buttons */}
            <div className="lg:col-span-6">
              {/* Official Crest + EST. 2024 */}
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white p-1.5 shadow-md ring-1 ring-sky-200/80 sm:h-20 sm:w-20">
                  <img
                    src={BRAND_MEDIA.logo}
                    alt="Official Emblem of Heat Pipe and Heat System Association (HPA), Thailand"
                    width={80}
                    height={80}
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50/90 px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-widest text-sky-800">
                    EST. 2024
                  </span>
                  <div className="mt-1.5 text-xs font-semibold text-slate-500 sm:text-sm">
                    {t.brand.thaiSubtitle}
                  </div>
                </div>
              </div>

              {/* Main Association Headline */}
              <h1 className="mt-6 font-display text-3xl font-bold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                {t.home.heroTitle}{' '}
                <span className="thermal-text">{t.home.heroHighlight}</span>
              </h1>

              {/* Concise 1-Sentence Mission Tagline */}
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {t.brand.tagline}
              </p>

              {/* Two Clean Action Buttons (Sky-Indigo Vibrant Primary + Crisp Glass Secondary) */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/about-us/"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
                >
                  {t.home.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/technologies/"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-300/90 bg-white/95 px-5 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-orange-400 hover:text-orange-700"
                >
                  <Thermometer className="h-4 w-4 text-orange-600" />
                  {isTh ? 'เทคโนโลยีท่อความร้อน' : 'Heat Pipe Technologies'}
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: Large Prestigious Real Photography Collage */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/90 bg-white p-2 shadow-xl shadow-sky-900/10 ring-1 ring-slate-200/80">
                {/* Main Featured Real Photo: Joint 22nd IHPC & 16th IHPS Opening Ceremony */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src="/images/home-04.webp"
                    alt="Joint 22nd International Heat Pipe Conference and 16th International Heat Pipe Symposium Opening Ceremony in Thailand"
                    width={1920}
                    height={1280}
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2 sm:inset-x-4 sm:bottom-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-sky-800 backdrop-blur-sm">
                        <Globe2 className="h-3 w-3 text-sky-600" />
                        {isTh ? 'เวทีวิชาการระดับโลกในประเทศไทย' : 'INTERNATIONAL STAGE · THAILAND'}
                      </span>
                      <p className="mt-1.5 text-xs font-semibold text-white drop-shadow-xs sm:text-sm">
                        {isTh
                          ? 'การประชุมร่วม 22nd IHPC & 16th IHPS ณ ประเทศไทย'
                          : 'Joint 22nd IHPC & 16th IHPS Opening Ceremony, Thailand'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Subtle Editorial 2-Photo Highlight Strip Underneath */}
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src="/images/home-03.webp"
                      alt="HPA Official Ceremony at Joint 22nd IHPC and 16th IHPS"
                      width={1280}
                      height={704}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-100">
                    <img
                      src="/images/home-05.webp"
                      alt="International Keynote Lecture at IHPC&S Thailand"
                      width={1200}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE MISSION — SOFT SKY LAB TINT BAND (3 Visual Pillars, Scannable in 3 Seconds) */}
      <section className="border-b border-sky-200/70 bg-gradient-to-b from-sky-50/90 via-indigo-50/40 to-sky-50/60 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-sky-700">
                {t.home.aboutKicker}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.home.aboutTitle}
              </h2>
            </div>
            <Link
              href="/about-us/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-sky-300/80 bg-white px-5 text-sm font-semibold text-sky-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:bg-sky-50"
            >
              {isTh ? 'คณะกรรมการบริหารและเครือข่ายพันธมิตร' : 'Board & 19 Partner Institutions'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {missionPillars.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.tag}
                  className="group relative overflow-hidden rounded-2xl border border-white/90 bg-white/95 p-6 shadow-sm shadow-sky-900/5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accentTop}`}
                  />
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {item.tag}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED ACTIVITIES & HIGHLIGHTS — CRISP WHITE BAND + MAGAZINE BENTO PHOTO GRID */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-indigo-600">
                {isTh ? 'ผลงานและกิจกรรมระดับนานาชาติ' : 'FEATURED ACTIVITIES & PROJECTS'}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.home.newsTitle}
              </h2>
            </div>
            <Link
              href="/activities/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {isTh ? 'ดูผลงานทั้งหมด' : 'View All Activities'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Magazine Bento Photo Grid (Photography-First, Clean Contrast Scrims) */}
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {/* Large Left Feature: ASSCA 2026 Official Delegation Photo */}
            <Link
              href="/assca2026/"
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 shadow-md transition-all hover:shadow-xl lg:col-span-7 lg:min-h-[460px]"
            >
              <img
                src="/images/assca2026-03.webp"
                alt="Seventh Asian School on Superconductivity and Cryogenics for Accelerators (ASSCA 2026) at Korea University Sejong Campus"
                width={1200}
                height={902}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/5"
              />
              <div className="relative z-10 p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/95 px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
                  <Atom className="h-3.5 w-3.5" /> ASSCA 2026 · KOREA UNIVERSITY
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {isTh
                    ? 'คณะผู้แทนไทยในโครงการ ASSCA 2026 ณ เกาหลีใต้'
                    : 'Team Thailand at ASSCA 2026, South Korea'}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200">
                  {isTh
                    ? 'นักศึกษาและนักวิจัยจาก ม.ศิลปากร มช. ม.นเรศวร มทร.ล้านนา และ SLRI ร่วมอบรมด้านตัวนำยิ่งยวดและความเย็นยิ่งยวด (1–8 ก.พ. 2026)'
                    : 'Students and researchers from SU, CMU, NU, RMUTL, and SLRI at the 7th Asian School on Superconductivity and Cryogenics.'}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-transform group-hover:translate-x-1">
                  {isTh ? 'อ่านรายงานและชมภาพ 28 ภาพ' : 'Read report & 28 photos'} <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>

            {/* Right Stack: Stem City Boardgame + IHPC&S & Sakura Exchange */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Link
                href="/stem-city-boardgame/"
                className="group relative flex min-h-[220px] flex-1 flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 shadow-md transition-all hover:shadow-xl"
              >
                <img
                  src="/images/stem-city-12.webp"
                  alt="Stem City Educational Boardgame cards and dice"
                  width={1200}
                  height={902}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"
                />
                <div className="relative z-10 p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/95 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white">
                    <Puzzle className="h-3 w-3" /> STEM OUTREACH
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-white">
                    {isTh ? 'บอร์ดเกมสะเต็มศึกษา Stem City' : 'Stem City Educational Boardgame'}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {isTh
                      ? 'คู่มือการเล่นและคำอธิบายการ์ด PDF ดาวน์โหลดฟรี พร้อมภาพกิจกรรม 23 ภาพ'
                      : 'Free downloadable PDF manuals & card guides with 23 classroom workshop photos.'}
                  </p>
                </div>
              </Link>

              <Link
                href="/activities/"
                className="group relative flex min-h-[220px] flex-1 flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 shadow-md transition-all hover:shadow-xl"
              >
                <img
                  src="/images/home-07.webp"
                  alt="Joint 22nd IHPC and 16th IHPS international session in Thailand"
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"
                />
                <div className="relative z-10 p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/95 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white">
                    <Globe2 className="h-3 w-3" /> IHPC&amp;S · SAKURA EXCHANGE
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-white">
                    {isTh ? '22nd IHPC & 16th IHPS และโครงการแลกเปลี่ยน' : 'Joint 22nd IHPC & 16th IHPS Thailand'}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {isTh
                      ? 'ความสำเร็จการประชุมท่อความร้อนระดับโลกในไทย และโครงการแลกเปลี่ยน Sakura Science'
                      : 'World heat pipe conference milestones in Thailand, host handovers, and Sakura Science.'}
                  </p>
                </div>
              </Link>
            </div>
          </div>

          {/* Sleek Membership Callout Strip */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200/90 bg-gradient-to-r from-sky-50 via-white to-orange-50/75 p-6 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-white sm:flex">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-sky-700">
                  {t.membership.kicker}
                </div>
                <div className="mt-0.5 font-display text-lg font-bold text-slate-900">
                  {isTh ? 'ร่วมเป็นสมาชิกเครือข่ายสมาคม สทรร (HPA Thailand)' : 'Join the HPA Thailand Engineering Network'}
                </div>
              </div>
            </div>
            <Link
              href="/membership/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-sky-700"
            >
              {t.nav.membership} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. SUPPORTING SECTION: ASSOCIATED STISWB 2027 CONFERENCE SERIES (Distinct Warm-Cool Editorial Band) */}
      <section className="border-b border-indigo-200/60 bg-gradient-to-br from-indigo-50/75 via-slate-50 to-orange-50/60 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-orange-600">
                <Sparkles className="h-3.5 w-3.5" />
                {t.home.flagshipKicker}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.home.flagshipTitle}
              </h2>
            </div>
            <Link
              href="/stiswb-conference/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-5 text-sm font-semibold text-indigo-800 shadow-xs transition-colors hover:border-indigo-400 hover:bg-indigo-50"
            >
              {isTh ? 'ศูนย์รวม STISWB Hub' : 'Open STISWB Hub'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {t.home.flagshipCards.map((card) => (
              <article
                key={card.id}
                className={`relative flex flex-col overflow-hidden rounded-2xl border bg-white/95 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-7 ${
                  card.tone === 'hot'
                    ? 'border-orange-200/80 border-t-4 border-t-orange-500'
                    : 'border-sky-200/80 border-t-4 border-t-sky-600'
                }`}
              >
                <div
                  className={`font-mono-tech text-[11px] font-bold uppercase tracking-wider ${
                    card.tone === 'hot' ? 'text-orange-600' : 'text-sky-700'
                  }`}
                >
                  {card.badge}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">{card.acronym}</h3>
                <p className="mt-1 text-sm font-medium leading-relaxed text-slate-600">{card.fullTitle}</p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
                    {card.dates}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                    {card.venue}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Ticket className="h-4 w-4 shrink-0 text-slate-400" />
                    {(card.id === 'hs-stiswb-2027' ? FLAGSHIP_2027.hsStiswb : FLAGSHIP_2027.stiswb)[isTh ? 'feeTh' : 'feeEn']}
                  </span>
                  <a href={(card.id === 'hs-stiswb-2027' ? FLAGSHIP_2027.hsStiswb : FLAGSHIP_2027.stiswb).cfpUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-sky-700 underline-offset-2 hover:underline"><Send className="h-4 w-4 shrink-0" /> {(card.id === 'hs-stiswb-2027' ? FLAGSHIP_2027.hsStiswb : FLAGSHIP_2027.stiswb)[isTh ? 'submitTh' : 'submitEn']} ↗</a>
                </div>

                <div className="mt-6">
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white shadow-xs transition-colors ${
                      card.tone === 'hot'
                        ? 'bg-orange-600 hover:bg-orange-700'
                        : 'bg-sky-600 hover:bg-sky-700'
                    }`}
                  >
                    {card.cta}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Link
              href="/stiswb-conference/proceedings/"
              className="group flex items-center gap-3.5 rounded-2xl border border-white/90 bg-white/90 p-4 shadow-xs transition-all hover:border-sky-300 hover:shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 transition-colors group-hover:bg-sky-600 group-hover:text-white">
                <BookOpen className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-slate-900">{t.nav.stiswbSub.proceedings.label}</div>
                <div className="mt-0.5 text-xs text-slate-500">{t.nav.stiswbSub.proceedings.desc}</div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-sky-600" />
            </Link>

            <Link
              href="/stiswb-conference/statistics/"
              className="group flex items-center gap-3.5 rounded-2xl border border-white/90 bg-white/90 p-4 shadow-xs transition-all hover:border-orange-300 hover:shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold text-slate-900">{t.nav.stiswbSub.statistics.label}</div>
                <div className="mt-0.5 text-xs text-slate-500">{t.nav.stiswbSub.statistics.desc}</div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-orange-600" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PHOTO ARCHIVE GALLERY */}
      <section className="bg-white/90 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-sky-700">
                <Camera className="h-3.5 w-3.5" />
                {t.home.galleryKicker}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.home.galleryTitle}
              </h2>
            </div>
          </div>
          <PhotoGallery images={HOME_GALLERY} altPrefix="HPA IHPC&S and STISWB Highlight" initialCount={8} />
        </div>
      </section>
    </div>
  );
}
