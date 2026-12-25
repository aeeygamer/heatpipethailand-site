'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Download, ExternalLink, Gamepad2, Images, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { EXTERNAL_LINKS } from '@/data/shared';
import { STEM_CITY_GALLERY } from '@/data/media';
import { PhotoGallery } from '@/components/PhotoGallery';

export default function StemCityBoardgamePage() {
  const { lang, t } = useLanguage();

  const downloadLinks = [EXTERNAL_LINKS.stemCityManualPdf, EXTERNAL_LINKS.stemCityCardsPdf];

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/activities/"
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-orange-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {lang === 'th' ? 'กลับไปหน้ารวมผลงานและกิจกรรมทั้งหมด' : 'Back to Activities & Past Projects'}
          </Link>
          <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Gamepad2 className="h-3.5 w-3.5" />
            {t.boardgame.kicker}
          </div>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.boardgame.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{t.boardgame.lead}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Downloads */}
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
            <BookOpen className="h-4 w-4" />
            {t.boardgame.downloadsTitle}
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {t.boardgame.downloads.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl border-t-4 border-t-sky-600 p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 font-mono-tech text-xs font-semibold text-sky-700">
                      {idx === 0 ? <BookOpen className="h-3.5 w-3.5" /> : <Layers className="h-3.5 w-3.5" />}
                      {item.code}
                    </span>
                    <Sparkles className="h-4 w-4 text-orange-500" />
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-slate-900">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>

                <div className="mt-6">
                  <a
                    href={downloadLinks[idx]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-sky-700"
                  >
                    <Download className="h-4 w-4" />
                    {item.cta}
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Highlights banner */}
        <div className="mt-10 glass-card rounded-2xl bg-gradient-to-r from-sky-50/80 via-white to-orange-50/70 p-6 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                {lang === 'th' ? 'กลุ่มเป้าหมาย' : 'Target Learners'}
              </div>
              <div className="mt-1 font-display text-base font-bold text-slate-900">
                {lang === 'th' ? 'นักเรียนมัธยมศึกษาและครูผู้สอน' : 'High School Students & Teachers'}
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-700">
                {lang === 'th' ? 'แนวทางการเรียนรู้' : 'Learning Approach'}
              </div>
              <div className="mt-1 font-display text-base font-bold text-slate-900">
                {lang === 'th' ? 'การเรียนรู้เชิงรุกด้าน STEM' : 'Hands-On STEM Problem Solving'}
              </div>
            </div>
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
                {lang === 'th' ? 'เอกสารประกอบการสอน' : 'Open Classroom Resources'}
              </div>
              <div className="mt-1 font-display text-base font-bold text-slate-900">
                {lang === 'th' ? 'คู่มือการเล่น + คู่มือการ์ดครบชุด' : 'Full Playing Manual & Card Guides'}
              </div>
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="mt-14">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Images className="h-4 w-4" />
            {lang === 'th' ? `คลังภาพ (${STEM_CITY_GALLERY.length} ภาพ)` : `PHOTO ARCHIVE (${STEM_CITY_GALLERY.length} PHOTOS)`}
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">{t.boardgame.galleryTitle}</h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">{t.boardgame.galleryLead}</p>

          <div className="mt-6">
            <PhotoGallery
              images={STEM_CITY_GALLERY}
              altPrefix="Stem City Boardgame classroom pilot & components"
              initialCount={12}
              columns="grid-4"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
