'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  Gamepad2,
  Globe2,
  Images,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ASSCA_GALLERY, HOME_GALLERY, STEM_CITY_GALLERY } from '@/data/media';
import { EXTERNAL_LINKS } from '@/data/shared';
import { PhotoGallery } from '@/components/PhotoGallery';

type ActivityCategory = 'all' | 'international' | 'stem' | 'symposia';

export default function ActivitiesPage() {
  const { lang } = useLanguage();
  const isTh = lang === 'th';
  const [category, setCategory] = useState<ActivityCategory>('all');

  const tabs: { id: ActivityCategory; label: string }[] = [
    { id: 'all', label: isTh ? 'ผลงานทั้งหมด' : 'All Activities' },
    { id: 'international', label: isTh ? 'อบรมและแลกเปลี่ยนนานาชาติ' : 'International Schools & Exchange' },
    { id: 'stem', label: isTh ? 'นวัตกรรมสะเต็มศึกษา' : 'STEM Education' },
    { id: 'symposia', label: isTh ? 'การประชุมวิชาการระดับนานาชาติ' : 'Conferences & Symposia' },
  ];

  const show = (cat: Exclude<ActivityCategory, 'all'>) => category === 'all' || category === cat;

  return (
    <div>
      {/* Bright Futuristic Lab Header */}
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Sparkles className="h-3.5 w-3.5" />
            {isTh ? 'ผลงาน กิจกรรม และโครงการที่ผ่านมา' : 'PAST ACTIVITIES, OUTREACH & PROJECTS'}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isTh
              ? 'ผลงานและกิจกรรมของสมาคม (HPA Thailand)'
              : 'Association Activities & Past Projects'}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
            {isTh
              ? 'รวบรวมโครงการเด่นของสมาคมท่อความร้อนและระบบความร้อน ประเทศไทย ทั้งการส่งคณะผู้แทนวิชาการระดับนานาชาติ สื่อการเรียนรู้สะเต็มศึกษา โครงการแลกเปลี่ยน และการจัดประชุมวิชาการนานาชาติ'
              : 'Explore key initiatives led and coordinated by HPA Thailand — from international cryogenics training schools and classroom STEM boardgames to global heat pipe symposia.'}
          </p>

          {/* Category Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`min-h-[42px] rounded-xl px-4 text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-sky-400 hover:text-sky-700'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
        {/* 1. ASSCA 2026 */}
        {show('international') && (
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card glass-card-hover overflow-hidden rounded-3xl border-t-4 border-t-indigo-600 p-6 sm:p-8"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                    <Atom className="h-3.5 w-3.5" />
                    {isTh ? 'อบรมนานาชาติ · เกาหลีใต้' : 'INTERNATIONAL TRAINING SCHOOL · SOUTH KOREA'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-slate-500">
                    <Calendar className="h-3.5 w-3.5" /> 1–8 Feb 2026
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  {isTh
                    ? 'คณะผู้แทนไทยเข้าร่วม ASSCA 2026 ณ Korea University สาธารณรัฐเกาหลี'
                    : 'Thai Delegation at ASSCA 2026 — Korea University, South Korea'}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {isTh
                    ? 'สมาคมท่อความร้อนและระบบความร้อน (HPA) ประสานงานนำนักศึกษาและนักวิจัยจาก 5 สถาบันชั้นนำของไทย (ศิลปากร, เชียงใหม่, นเรศวร, มทร.ล้านนา และสถาบันวิจัยแสงซินโครตรอน SLRI) เข้าร่วมอบรม 7th Asian School on Superconducting and Cryogenics for Accelerators'
                    : 'Coordinated by HPA Thailand, uniting students and researchers from 5 Thai institutions (Silpakorn, Chiang Mai, Naresuan, RMUTL, and SLRI) at the 7th Asian School on Superconducting and Cryogenics for Accelerators.'}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {['Accelerator Physics', 'Superconducting Magnet Technology', 'Cryogenic Systems'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-1 text-xs font-medium text-indigo-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/assca2026/"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    {isTh ? `อ่านรายละเอียดและดูภาพทั้งหมด (${ASSCA_GALLERY.length} ภาพ)` : `Full Report & Gallery (${ASSCA_GALLERY.length} Photos)`}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
                {ASSCA_GALLERY.slice(0, 4).map((img, i) => (
                  <Link
                    key={img.id}
                    href="/assca2026/"
                    className="group aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                  >
                    <img
                      src={img.src}
                      alt={`ASSCA 2026 Team Thailand ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </motion.article>
        )}

        {/* 2. Stem City Boardgame */}
        {show('stem') && (
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card glass-card-hover overflow-hidden rounded-3xl border-t-4 border-t-sky-600 p-6 sm:p-8"
          >
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                  <Gamepad2 className="h-3.5 w-3.5" />
                  {isTh ? 'นวัตกรรมสะเต็มศึกษา · สื่อการเรียนรู้' : 'STEM EDUCATION OUTREACH · BOARDGAME'}
                </span>

                <h2 className="mt-3 font-display text-2xl font-bold text-slate-900">
                  {isTh ? 'บอร์ดเกมส์ Stem City (Stem City Boardgame)' : 'Stem City Boardgame'}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {isTh
                    ? 'สื่อการเรียนรู้บอร์ดเกมส์สะเต็มศึกษาที่นำไปทดลองใช้งานจริงกับนักเรียนมัธยมศึกษาตอนปลายและคุณครู พร้อมคู่มือการเล่นและคำอธิบายการ์ดครบชุดให้ดาวน์โหลดใช้งานในห้องเรียนได้ฟรี'
                    : 'Classroom-piloted educational boardgame co-tested with high school students and teachers to foster hands-on STEM thinking, with free downloadable playing manual and card guides.'}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Link
                    href="/stem-city-boardgame/"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    {isTh ? `ดูรายละเอียดและภาพกิจกรรม (${STEM_CITY_GALLERY.length} ภาพ)` : `Open Showcase (${STEM_CITY_GALLERY.length} Photos)`}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={EXTERNAL_LINKS.stemCityManualPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {isTh ? 'คู่มือการเล่น (PDF)' : 'Manual PDF'}
                  </a>
                  <a
                    href={EXTERNAL_LINKS.stemCityCardsPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {isTh ? 'คำอธิบายการ์ด (PDF)' : 'Card Guide PDF'}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
                {STEM_CITY_GALLERY.slice(0, 4).map((img, i) => (
                  <Link
                    key={img.id}
                    href="/stem-city-boardgame/"
                    className="group aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                  >
                    <img
                      src={img.src}
                      alt={`Stem City Boardgame ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </motion.article>
        )}

        {/* 3. IHPC & IHPS + Sakura + STISWB Handover Grid */}
        {(show('symposia') || show('international')) && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {show('symposia') && (
              <article className="glass-card glass-card-hover flex flex-col rounded-2xl border-t-4 border-t-orange-500 p-6">
                <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                  {isTh ? 'การประชุมท่อความร้อนระดับโลก · ประเทศไทย' : 'GLOBAL HEAT PIPE SYMPOSIUM · THAILAND'}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                  {isTh
                    ? 'การประชุมร่วม 22nd IHPC และ 16th IHPS ในประเทศไทย'
                    : 'Joint 22nd IHPC & 16th IHPS Conference in Thailand'}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {isTh
                    ? 'ความสำเร็จในการจัดการประชุม International Heat Pipe Conference ครั้งที่ 22 ร่วมกับ International Heat Pipe Symposium ครั้งที่ 16 ในประเทศไทย รวมผู้เชี่ยวชาญด้านท่อความร้อนจากทั่วโลก'
                    : 'Landmark international gathering uniting the 22nd International Heat Pipe Conference and 16th International Heat Pipe Symposium in Thailand.'}
                </p>
                <div className="mt-4 font-mono-tech text-xs text-slate-500">
                  {isTh ? 'ชมภาพบรรยากาศพิธีเปิดด้านล่าง ↓' : 'Archived opening ceremony photos below ↓'}
                </div>
              </article>
            )}

            {show('symposia') && (
              <article className="glass-card glass-card-hover flex flex-col rounded-2xl border-t-4 border-t-sky-600 p-6">
                <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                  {isTh ? 'เครือข่ายงานประชุมวิชาการ · 2009–2027' : 'INTERNATIONAL CONFERENCE SERIES'}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                  {isTh
                    ? 'รับมอบธงเจ้าภาพ STISWB และคลัง Proceedings 18 ครั้ง'
                    : 'Official STISWB Host Handover & 18-Edition Archive'}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {isTh
                    ? 'สมาคมฯ รับมอบธงเจ้าภาพจัดการประชุมวิชาการ STISWB อย่างเป็นทางการ พร้อมรวบรวมคลังเอกสาร Proceedings (15 เล่ม PDF) และสถิติบทความกว่า 1,515 เรื่อง'
                    : 'Official handover of the STISWB conference flag to HPA Thailand, maintaining the 2009–2026 Proceedings library (15 PDFs) and 1,515+ accepted papers record.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-200/70 pt-3 text-sm font-semibold">
                  <Link href="/stiswb-conference/proceedings/" className="inline-flex items-center gap-1 text-sky-700 hover:text-orange-600">
                    <BookOpen className="h-3.5 w-3.5" /> {isTh ? 'คลัง Proceedings' : 'Proceedings'}
                  </Link>
                  <a
                    href={EXTERNAL_LINKS.rmutiFlagHandover}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-sky-700"
                  >
                    {isTh ? 'ข่าวมอบธง' : 'Handover News'} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            )}

            {show('international') && (
              <article className="glass-card glass-card-hover flex flex-col rounded-2xl border-t-4 border-t-rose-500 p-6">
                <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-rose-600">
                  <Globe2 className="h-3.5 w-3.5" />
                  {isTh ? 'โครงการแลกเปลี่ยน · ไทย–ญี่ปุ่น' : 'ACADEMIC EXCHANGE · THAILAND–JAPAN'}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                  {isTh ? 'โครงการแลกเปลี่ยนวิทยาศาสตร์ Sakura (Sakura Program)' : 'Sakura Science Exchange Program'}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {isTh
                    ? 'โครงการแลกเปลี่ยนเยาวชน นักวิจัย และความร่วมมือทางวิชาการร่วมกับสถาบันอุดมศึกษาพันธมิตรในประเทศญี่ปุ่น (ติดตามประกาศรอบถัดไป)'
                    : 'Academic and youth scientific exchange initiative coordinated with partner research universities in Japan.'}
                </p>
                <div className="mt-4 border-t border-slate-200/70 pt-3">
                  <Link href="/sakura-program/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-orange-600">
                    {isTh ? 'ดูข้อมูลโครงการ' : 'Program Details'} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            )}
          </div>
        )}

        {/* Archived Photo Highlights (IHPC&S & STISWB) */}
        {show('symposia') && (
          <div className="pt-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              <Images className="h-4 w-4" />
              {isTh ? `คลังภาพ IHPC&S Thailand & STISWB (${HOME_GALLERY.length} ภาพ)` : `IHPC&S THAILAND & STISWB ARCHIVE (${HOME_GALLERY.length} PHOTOS)`}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
              {isTh ? 'ภาพบรรยากาศงานประชุมและกิจกรรมวิชาการที่ผ่านมา' : 'Past Symposia & Opening Ceremony Highlights'}
            </h2>
            <div className="mt-5">
              <PhotoGallery images={HOME_GALLERY} altPrefix="HPA IHPC&S and STISWB archive" initialCount={8} columns="grid-4" />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
