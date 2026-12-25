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
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { HeatPipeHeroVisualizer } from '@/components/HeatPipeHeroVisualizer';
import { MultiHeatPipeShowcase } from '@/components/MultiHeatPipeShowcase';
import { PhotoGallery } from '@/components/PhotoGallery';
import { ASSCA_GALLERY, HOME_GALLERY, STEM_CITY_GALLERY } from '@/data/media';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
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
      {/* 1. HERO: Bright Clean Futuristic Lab + 5-Architecture Interactive Heat Pipe Showcase */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#f8fafc] to-sky-50/35 pt-10 pb-14 sm:pt-14 sm:pb-20">
        <HeatPipeHeroVisualizer />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0}
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-700 shadow-xs backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full thermal-bar" />
              <span>{t.home.kicker}</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={1}
              variants={fadeUp}
              className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] lg:leading-[1.08]"
            >
              {t.home.heroTitle}{' '}
              <span className="thermal-text">{t.home.heroHighlight}</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={2}
              variants={fadeUp}
              className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              {t.home.heroSubtitle}
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={3}
              variants={fadeUp}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/about-us/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-sky-700"
              >
                {t.home.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/activities/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-6 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700"
              >
                {t.home.ctaSecondary}
              </Link>
              <Link
                href="/membership/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-sky-200 bg-sky-50/80 px-5 text-sm font-semibold text-sky-800 transition-all hover:bg-sky-100"
              >
                <Users className="h-4 w-4" />
                {t.nav.membership}
              </Link>
            </motion.div>
          </div>

          {/* Interactive 5-Type Heat Pipe Engineering Blueprint Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-8 sm:mt-10"
          >
            <MultiHeatPipeShowcase />
          </motion.div>

          {/* Compact Impact Counters */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {t.home.metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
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

      {/* 2. CORE MISSION FIRST: ABOUT HPA & 5 KEY OBJECTIVES */}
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
              <div className="mt-6 flex flex-wrap gap-3">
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

      {/* 3. PAST ACTIVITIES & PROJECTS HIGHLIGHTS (ASSCA 2026, Stem City, IHPC&S, Sakura) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-600">
              {isTh ? 'ผลงานและกิจกรรมของสมาคม' : 'ASSOCIATION ACTIVITIES & PAST PROJECTS'}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.home.newsTitle}
            </h2>
          </div>
          <Link
            href="/activities/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            {isTh ? 'ดูผลงานที่ผ่านมาทั้งหมด' : 'View All Activities'} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Visual Featured Project Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* ASSCA 2026 */}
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

          {/* Stem City Boardgame */}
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

          {/* IHPC&S Thailand + Sakura */}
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
      </section>

      {/* 4. SUPPORTING SECTION: ASSOCIATED STISWB CONFERENCE SERIES (PLACED AFTER CORE MISSION & ACTIVITIES) */}
      <section className="border-y border-slate-200/80 bg-white/75 py-16 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

          {/* Quick STISWB Resource Strip */}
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
        </div>
      </section>

      {/* 5. LOCALIZED PHOTO GALLERY (IHPC&S & HPA HIGHLIGHTS) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
      </section>
    </div>
  );
}
