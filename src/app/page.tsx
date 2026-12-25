'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  BookOpen,
  BarChart3,
  Puzzle,
  Atom,
  Globe2,
  Thermometer,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PhotoGallery } from '@/components/PhotoGallery';
import { HEAT_PIPE_TECHNOLOGIES } from '@/components/MultiHeatPipeShowcase';
import { ASSCA_GALLERY, BRAND_MEDIA, HOME_GALLERY, STEM_CITY_GALLERY } from '@/data/media';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function HomePage() {
  const { lang, t } = useLanguage();
  const isTh = lang === 'th';

  return (
    <div>
      {/* 1. OFFICIAL PRESTIGE ASSOCIATION BANNER HERO (Clean Futuristic Lab Bright Theme) */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-white via-[#f8fafc] to-sky-50/50 py-12 sm:py-16 lg:py-20">
        {/* Soft Architectural Thermal Ambient Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky-400/12 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Official Horizontal Split Association Banner: Logo Left | Name & Identity Right */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 shadow-lg shadow-slate-900/5 backdrop-blur-xl">
            <div className="h-1.5 w-full thermal-bar" aria-hidden="true" />

            {/* Top Split Row: Logo on Left, Association Title on Right (works side-by-side on mobile & desktop!) */}
            <div className="flex flex-row items-center gap-4 bg-gradient-to-r from-sky-50/70 via-white to-orange-50/40 p-5 sm:gap-8 sm:p-8 lg:gap-10 lg:px-12 lg:py-10">
              {/* Left: Official Crest */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="flex shrink-0 flex-col items-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white p-1.5 shadow-md ring-1 ring-slate-200/90 sm:h-32 sm:w-32 sm:p-2 lg:h-40 lg:w-40">
                  <img
                    src={BRAND_MEDIA.logo}
                    alt="Official Emblem of Heat Pipe and Heat System Association (HPA), Thailand"
                    width={160}
                    height={160}
                    className="h-full w-full shrink-0 rounded-full object-contain"
                  />
                </div>
                <div className="mt-2 font-mono-tech text-[10px] font-bold uppercase tracking-widest text-sky-700 sm:mt-3 sm:text-xs">
                  EST. 2022
                </div>
              </motion.div>

              {/* Right: Association Name & Official Identity */}
              <motion.div
                initial="hidden"
                animate="visible"
                className="min-w-0 flex-1 text-left"
              >
                <motion.div
                  custom={0}
                  variants={fadeUp}
                  className="inline-flex max-w-full items-start gap-1.5 rounded-xl border border-sky-200/80 bg-white/95 px-2.5 py-1 font-mono-tech text-[10px] font-semibold leading-snug tracking-wide text-sky-800 sm:items-center sm:rounded-full sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                >
                  <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-sky-600 sm:mt-0 sm:h-3.5 sm:w-3.5" />
                  <span className="break-words">{t.home.kicker}</span>
                </motion.div>

                <motion.h1
                  custom={1}
                  variants={fadeUp}
                  className="mt-2.5 font-display text-xl font-bold leading-snug tracking-tight text-slate-900 sm:mt-4 sm:text-4xl lg:text-5xl lg:leading-[1.1]"
                >
                  {t.home.heroTitle}{' '}
                  <span className="thermal-text">{t.home.heroHighlight}</span>
                </motion.h1>

                <motion.p
                  custom={2}
                  variants={fadeUp}
                  className="mt-1.5 font-display text-xs font-semibold text-slate-500 sm:mt-2 sm:text-base"
                >
                  {t.brand.thaiSubtitle}
                </motion.p>

                {/* Desktop Mission + CTAs right inside the right column */}
                <motion.p
                  custom={3}
                  variants={fadeUp}
                  className="mt-4 hidden max-w-2xl text-base leading-relaxed text-slate-600 lg:block"
                >
                  {t.home.heroSubtitle}
                </motion.p>

                <motion.div
                  custom={4}
                  variants={fadeUp}
                  className="mt-6 hidden flex-wrap items-center gap-3 lg:flex"
                >
                  <Link
                    href="/about-us/"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sky-700"
                  >
                    {t.home.ctaPrimary}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/technologies/"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:text-sky-700"
                  >
                    <Thermometer className="h-4 w-4 text-orange-600" />
                    {isTh ? 'รู้จักเทคโนโลยีท่อความร้อน' : 'Heat Pipe Technologies'}
                  </Link>
                </motion.div>
              </motion.div>
            </div>

            {/* Mobile / Tablet Mission & CTA Strip neatly below the split banner */}
            <div className="border-t border-slate-200/80 bg-white/90 px-5 py-5 sm:px-8 lg:hidden">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {t.home.heroSubtitle}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/about-us/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700"
                >
                  {t.home.ctaPrimary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/technologies/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700"
                >
                  <Thermometer className="h-4 w-4 text-orange-600" />
                  {isTh ? 'รู้จักเทคโนโลยีท่อความร้อน' : 'Heat Pipe Technologies'}
                </Link>
              </div>
            </div>
          </div>

          {/* Concise Impact Metrics */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {t.home.metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="glass-card rounded-2xl p-4 sm:p-5"
              >
                <div className="font-mono-tech text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {m.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{m.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CORE MISSION: ABOUT HPA & 5 KEY OBJECTIVES */}
      <section className="border-b border-slate-200/80 bg-white/85 py-16 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                {t.home.aboutKicker}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.home.aboutTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{t.home.aboutBody}</p>
              <div className="mt-6">
                <Link
                  href="/about-us/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700"
                >
                  {isTh ? 'โครงสร้างและคณะกรรมการบริหาร' : 'Governance & Executive Board'}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-500">
                {t.home.objectivesTitle}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {t.home.objectives.map((obj, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className={`glass-card flex items-start gap-3 rounded-xl p-4 ${idx === 4 ? 'sm:col-span-2' : ''}`}
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                    <span className="text-sm font-medium leading-relaxed text-slate-700">{obj}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HEAT PIPE TECHNOLOGIES KNOWLEDGE GATEWAY (LINKS TO DEDICATED /technologies PAGE) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              <Thermometer className="h-3.5 w-3.5" />
              {isTh ? 'คลังความรู้วิศวกรรมท่อความร้อน' : 'TWO-PHASE THERMAL SCIENCE'}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {isTh ? 'ท่อความร้อนคืออะไร? & เทคโนโลยีทั้ง 6 รูปแบบ' : 'Heat Pipe Technologies Overview'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {isTh
                ? 'สำรวจกลไกการถ่ายเทความร้อนสองสถานะของท่อความร้อนทั้ง 6 ประเภทหลัก พร้อมแผนภาพจำลองการไหลเชิงวิชาการ'
                : 'Explore the 6 canonical two-phase heat transfer architectures with interactive engineering schematics.'}
            </p>
          </div>
          <Link
            href="/technologies/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            {isTh ? 'เข้าสู่หน้าเทคโนโลยีท่อความร้อน' : 'Explore All 6 Technologies'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {HEAT_PIPE_TECHNOLOGIES.map((tech) => (
            <Link
              key={tech.id}
              href={`/technologies/#${tech.id}`}
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl p-4"
            >
              <div>
                <span className="inline-flex rounded-md bg-sky-50 px-2 py-0.5 font-mono-tech text-[11px] font-bold text-sky-700">
                  {tech.abbr}
                </span>
                <div className="mt-2.5 font-display text-sm font-bold text-slate-900 group-hover:text-sky-700">
                  {isTh ? tech.nameTh : tech.nameEn}
                </div>
                <div className="mt-1 text-xs leading-snug text-slate-500">
                  {isTh ? tech.drivingForceTh : tech.drivingForceEn}
                </div>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 font-mono-tech text-[11px] font-semibold text-sky-700">
                {isTh ? 'ดูแผนภาพ' : 'View schematic'} <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. ACTIVITIES & PAST PROJECTS + MEMBERSHIP CALLOUT */}
      <section className="border-y border-slate-200/80 bg-white/80 py-16 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {isTh ? 'ผลงานและกิจกรรมที่ผ่านมา' : 'ASSOCIATION ACTIVITIES & PAST PROJECTS'}
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {t.home.newsTitle}
              </h2>
            </div>
            <Link
              href="/activities/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700"
            >
              {isTh ? 'ดูผลงานทั้งหมด' : 'View All Activities'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/assca2026/"
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img
                  src={ASSCA_GALLERY[0].src}
                  alt="ASSCA 2026 Team Thailand"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase text-indigo-700 shadow-xs">
                  <Atom className="h-3 w-3" /> ASSCA 2026 · KOREA
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-sky-700">
                  {isTh
                    ? 'คณะผู้แทนไทยในโครงการ ASSCA 2026 ณ Korea University'
                    : 'Team Thailand at ASSCA 2026, South Korea'}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {isTh
                    ? 'นักศึกษาและนักวิจัยจาก 5 สถาบันชั้นนำของไทยร่วมอบรมด้านตัวนำยิ่งยวดและความเย็นยิ่งยวด (1–8 ก.พ. 2026)'
                    : 'Delegation from SU, CMU, NU, RMUTL, and SLRI attending the 7th Asian School on Superconducting and Cryogenics.'}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                  {isTh ? 'ดูรายละเอียดและคลังภาพ 28 ภาพ' : 'View report & 28 photos'} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            <Link
              href="/stem-city-boardgame/"
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img
                  src={STEM_CITY_GALLERY[0].src}
                  alt="Stem City Boardgame"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase text-sky-700 shadow-xs">
                  <Puzzle className="h-3 w-3" /> STEM OUTREACH
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-sky-700">
                  {isTh ? 'บอร์ดเกมส์สะเต็มศึกษา Stem City' : 'Stem City Educational Boardgame'}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {isTh
                    ? 'บอร์ดเกมส์ที่นำไปทดลองใช้จริงกับนักเรียนและคุณครู พร้อมคู่มือการเล่นและคำอธิบายการ์ดดาวน์โหลดฟรี'
                    : 'Classroom-piloted STEM boardgame with free downloadable playing manual, card guide PDFs, and 23 workshop photos.'}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                  {isTh ? 'ดาวน์โหลดคู่มือและดูภาพ 23 ภาพ' : 'Download PDFs & 23 photos'} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            <Link
              href="/activities/"
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100">
                <img
                  src={HOME_GALLERY[0].src}
                  alt="Joint 22nd IHPC and 16th IHPS in Thailand"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase text-orange-700 shadow-xs">
                  <Globe2 className="h-3 w-3" /> IHPC&amp;S · SAKURA
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-sky-700">
                  {isTh
                    ? 'การประชุมร่วม 22nd IHPC & 16th IHPS และโครงการแลกเปลี่ยน'
                    : 'Joint 22nd IHPC & 16th IHPS Thailand & Exchanges'}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {isTh
                    ? 'รวมบันทึกความสำเร็จของการประชุมท่อความร้อนระดับโลกในประเทศไทย การรับมอบธงเจ้าภาพ และโครงการ Sakura Science'
                    : 'Highlights from the Joint 22nd IHPC & 16th IHPS in Thailand, STISWB host handover, and Sakura exchange program.'}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                  {isTh ? 'เปิดหน้ารวมผลงานทั้งหมด' : 'Explore full activities hub'} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>

          {/* Compact Membership Strip placed cleanly lower down the page */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200/80 bg-gradient-to-r from-sky-50/80 via-white to-orange-50/50 p-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                <Users className="h-4 w-4" />
                {t.membership.kicker}
              </div>
              <div className="mt-1 font-display text-lg font-bold text-slate-900">
                {isTh ? 'ร่วมเป็นส่วนหนึ่งของเครือข่ายสมาคม สทรร (HPA Thailand)' : 'Join the HPA Thailand Engineering Network'}
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {isTh
                  ? 'สำหรับคณาจารย์ นักวิจัย วิศวกร นักศึกษา และหน่วยงานที่สนใจด้านท่อความร้อนและระบบพลังงาน'
                  : 'Open to academics, engineers, researchers, students, and institutions advancing thermal and energy systems.'}
              </p>
            </div>
            <Link
              href="/membership/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              {t.nav.membership} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. SUPPORTING SECTION: ASSOCIATED STISWB CONFERENCE SERIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              <Sparkles className="h-3.5 w-3.5" />
              {t.home.flagshipKicker}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.home.flagshipTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.home.flagshipLead}
            </p>
          </div>
          <Link
            href="/stiswb-conference/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-sky-400 hover:text-sky-700"
          >
            {isTh ? 'ดูศูนย์รวม STISWB Hub' : 'Open STISWB Hub'} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {t.home.flagshipCards.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`glass-card glass-card-hover relative flex flex-col overflow-hidden rounded-2xl p-6 sm:p-7 ${
                card.tone === 'hot' ? 'border-t-4 border-t-orange-500' : 'border-t-4 border-t-sky-600'
              }`}
            >
              <div
                className={`font-mono-tech text-[11px] font-semibold uppercase tracking-wider ${
                  card.tone === 'hot' ? 'text-orange-600' : 'text-sky-700'
                }`}
              >
                {card.badge}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">{card.acronym}</h3>
              <p className="mt-1 text-sm font-semibold text-slate-700">{card.fullTitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.desc}</p>

              <div className="mt-5 space-y-1.5 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-600">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{card.dates}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>{card.venue}</span>
                </div>
              </div>

              <div className="mt-6 pt-1">
                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-colors ${
                    card.tone === 'hot'
                      ? 'bg-slate-900 hover:bg-orange-600'
                      : 'bg-sky-600 hover:bg-sky-700'
                  }`}
                >
                  {card.cta}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link
            href="/stiswb-conference/proceedings/"
            className="glass-card glass-card-hover group flex items-center gap-3.5 rounded-2xl p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 transition-colors group-hover:bg-sky-600 group-hover:text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-slate-900">{t.nav.stiswbSub.proceedings.label}</div>
              <div className="mt-0.5 text-xs text-slate-500">{t.nav.stiswbSub.proceedings.desc}</div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
          </Link>

          <Link
            href="/stiswb-conference/statistics/"
            className="glass-card glass-card-hover group flex items-center gap-3.5 rounded-2xl p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-600 group-hover:text-white">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-slate-900">{t.nav.stiswbSub.statistics.label}</div>
              <div className="mt-0.5 text-xs text-slate-500">{t.nav.stiswbSub.statistics.desc}</div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
          </Link>
        </div>
      </section>

      {/* 6. LOCALIZED PHOTO GALLERY */}
      <section className="border-t border-slate-200/80 bg-white/75 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              {t.home.galleryKicker}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.home.galleryTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{t.home.galleryLead}</p>
          </div>
          <PhotoGallery images={HOME_GALLERY} altPrefix="HPA IHPC&S and STISWB Highlight" initialCount={8} />
        </div>
      </section>
    </div>
  );
}
