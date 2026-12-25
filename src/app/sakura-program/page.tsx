'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Globe2, Mail, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CONTACT } from '@/data/shared';

export default function SakuraProgramPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-rose-700">
            <Globe2 className="h-3.5 w-3.5" />
            {t.sakura.kicker}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.sakura.title}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-8 shadow-sm backdrop-blur-xl sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-rose-300/20 via-orange-300/15 to-sky-300/20 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-700">
              <Sparkles className="h-3.5 w-3.5" />
              {t.sakura.badge}
            </span>

            <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.sakura.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.sakura.body}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT.email}?subject=Sakura%20Science%20Exchange%20Program%20Inquiry`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-sky-700"
              >
                <Mail className="h-4 w-4" />
                {t.sakura.ctaEmail}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700"
              >
                <ArrowLeft className="h-4 w-4" />
                {lang === 'th' ? 'กลับหน้าหลัก' : 'Back to Home'}
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
