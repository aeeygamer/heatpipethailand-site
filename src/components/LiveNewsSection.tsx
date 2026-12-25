'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Newspaper } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function LiveNewsSection() {
  const { lang, t } = useLanguage();
  const isTh = lang === 'th';
  const items = t.home.newsItems.slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Newspaper className="h-3.5 w-3.5" />
            {t.home.newsKicker}
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {isTh ? 'ข่าวประกาศและความเคลื่อนไหวล่าสุด' : 'Latest Association Updates'}
          </h2>
        </div>
        <Link
          href="/activities/"
          className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-orange-600"
        >
          {isTh ? 'ดูผลงานและข่าวทั้งหมด' : 'All Activities & News'} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="glass-card glass-card-hover flex flex-col rounded-2xl p-5">
            <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-sky-700">
              {item.badge}
            </div>
            <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-900">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            {item.href && item.cta && (
              <div className="mt-4 border-t border-slate-200/70 pt-3">
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-orange-600"
                  >
                    {item.cta} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-orange-600"
                  >
                    {item.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
