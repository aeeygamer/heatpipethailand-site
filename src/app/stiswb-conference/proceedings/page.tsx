'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Download, Search, FileX2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StiswbSubnav } from '@/components/StiswbSubnav';
import { PROCEEDINGS_ARCHIVE } from '@/data/shared';

export default function ProceedingsPage() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState<'all' | 'STISWB' | 'HS-STISWB'>('all');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROCEEDINGS_ARCHIVE.filter((item) => {
      if (series !== 'all' && item.series !== series) return false;
      if (onlyAvailable && !item.url) return false;
      if (!q) return true;
      return `${item.series} ${item.edition} ${item.year} ${item.venue} ${item.country} ${item.host}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, series, onlyAvailable]);

  const availableCount = PROCEEDINGS_ARCHIVE.filter((p) => Boolean(p.url)).length;

  return (
    <div>
      <section className="border-b border-slate-200/80 bg-white/85 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            DIGITAL ARCHIVE · {availableCount} PDF VOLUMES AVAILABLE
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.stiswb.proceedings.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{t.stiswb.proceedings.lead}</p>
        </div>
      </section>

      <StiswbSubnav />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Search & Filters */}
        <div className="glass-card mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.stiswb.proceedings.searchPlaceholder}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'STISWB', 'HS-STISWB'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSeries(tab)}
                className={`min-h-[40px] rounded-xl px-3.5 font-mono-tech text-xs font-semibold transition-colors cursor-pointer ${
                  series === tab
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-400'
                }`}
              >
                {tab === 'all' ? (lang === 'th' ? `ทั้งหมด (${PROCEEDINGS_ARCHIVE.length})` : `All (${PROCEEDINGS_ARCHIVE.length})`) : tab}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOnlyAvailable((v) => !v)}
              className={`min-h-[40px] rounded-xl px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                onlyAvailable
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-400'
              }`}
            >
              {lang === 'th' ? `เฉพาะที่มี PDF (${availableCount})` : `PDF Available (${availableCount})`}
            </button>
          </div>
        </div>

        {/* Resource Cards Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 6) * 0.03 }}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold ${
                      item.series === 'HS-STISWB'
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'bg-sky-50 text-sky-700'
                    }`}
                  >
                    {item.series}
                  </span>
                  <span className="font-mono-tech text-sm font-bold text-slate-900">{item.year}</span>
                </div>

                <h2 className="mt-2 font-display text-lg font-bold text-slate-900">{item.edition}</h2>
                <div className="mt-1 text-xs font-medium text-slate-500">{item.date}</div>
                <p className="mt-2 text-sm font-medium text-slate-800">{item.venue}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {lang === 'th' ? 'เจ้าภาพ: ' : 'Host: '}
                  {item.host}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <BookOpen className="h-3.5 w-3.5" />
                  {item.label}
                </span>

                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-sky-600"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {t.stiswb.proceedings.downloadBtn}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-500">
                    <FileX2 className="h-3.5 w-3.5" />
                    {t.stiswb.proceedings.unavailable}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
