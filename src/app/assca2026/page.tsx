'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Atom, Building2, Calendar, CheckCircle2, Globe2, Images, MapPin, Target } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ASSCA_GALLERY } from '@/data/media';
import { PhotoGallery } from '@/components/PhotoGallery';

export default function Assca2026Page() {
  const { lang, t } = useLanguage();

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
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-700">
            <Atom className="h-3.5 w-3.5" />
            {t.assca.kicker}
          </div>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.assca.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{t.assca.lead}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Quick Facts */}
        <div className="grid gap-4 md:grid-cols-3">
          {t.assca.facts.map((fact, idx) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="glass-card rounded-2xl p-5"
            >
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                {idx === 0 ? (
                  <Globe2 className="h-4 w-4" />
                ) : idx === 1 ? (
                  <Calendar className="h-4 w-4 text-orange-600" />
                ) : (
                  <MapPin className="h-4 w-4 text-indigo-600" />
                )}
                {fact.label}
              </div>
              <div className="mt-2 font-display text-base font-bold leading-snug text-slate-900">{fact.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Overview & Core Topics + National Participation */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-6 sm:p-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <Atom className="h-4 w-4" />
              {t.assca.overviewTitle}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{t.assca.overviewBody}</p>

            <h2 className="mt-6 font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-500">
              {lang === 'th' ? 'หัวข้อหลักของการอบรม' : 'Core Training Pillars'}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {t.assca.topics.map((topic, idx) => (
                <span
                  key={topic}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                    idx === 0
                      ? 'border-sky-200 bg-sky-50 text-sky-800'
                      : idx === 1
                        ? 'border-indigo-200 bg-indigo-50 text-indigo-800'
                        : 'border-orange-200 bg-orange-50 text-orange-800'
                  }`}
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
                <Target className="h-4 w-4" />
                {t.assca.objectivesTitle}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{t.assca.objectivesBody}</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 sm:p-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
              <Building2 className="h-4 w-4" />
              {t.assca.institutionsTitle}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{t.assca.institutionsIntro}</p>

            <ul className="mt-5 space-y-3">
              {t.assca.institutions.map((inst, idx) => (
                <li
                  key={inst}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white/80 p-3.5 text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span className="flex-1">{inst}</span>
                  <span className="font-mono-tech text-xs text-slate-400">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="mt-14">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Images className="h-4 w-4" />
            {lang === 'th' ? `ภาพบรรยากาศ (${ASSCA_GALLERY.length} ภาพ)` : `DELEGATION PHOTO ARCHIVE (${ASSCA_GALLERY.length} PHOTOS)`}
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">{t.assca.galleryTitle}</h2>
          <p className="mt-1.5 text-sm text-slate-600">
            {lang === 'th'
              ? 'ภาพกิจกรรมคณะผู้แทนประเทศไทย ณ Korea University (Sejong Campus) สาธารณรัฐเกาหลี (1–8 กุมภาพันธ์ 2026)'
              : 'Team Thailand moments from lectures, technical workshops, and campus sessions at Korea University (Sejong Campus), South Korea (1–8 February 2026).'}
          </p>

          <div className="mt-6">
            <PhotoGallery
              images={ASSCA_GALLERY}
              altPrefix="ASSCA 2026 Team Thailand delegation in South Korea"
              initialCount={12}
              columns="grid-4"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
