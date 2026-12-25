'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Newspaper } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { NEWS_SHEET_CSV_URL } from '@/data/shared';

interface NewsRow {
  badge: string;
  title: string;
  desc: string;
  href: string | null;
  cta: string | null;
  external: boolean;
}

// Lightweight RFC-4180 CSV parser (zero external dependencies)
function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\n' || (ch === '\r' && next === '\n')) {
      if (ch === '\r') i++;
      row.push(cell.trim());
      if (row.some((v) => v.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    if (row.some((v) => v.length > 0)) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.toLowerCase().trim());
  return rows.slice(1).map((r) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = r[idx] || '';
    });
    return obj;
  });
}

export function LiveNewsSection() {
  const { lang, t } = useLanguage();
  const isTh = lang === 'th';
  const [sheetRows, setSheetRows] = useState<Record<string, string>[] | null>(null);

  useEffect(() => {
    if (!NEWS_SHEET_CSV_URL) return;
    let active = true;
    fetch(NEWS_SHEET_CSV_URL)
      .then((res) => (res.ok ? res.text() : ''))
      .then((csv) => {
        if (!active || !csv) return;
        const parsed = parseCsv(csv).filter((r) => (r.title_en || r.title_th) && (r.published || 'yes').toLowerCase() !== 'no');
        if (parsed.length > 0) setSheetRows(parsed);
      })
      .catch(() => {
        // Silently fall back to static local news items
      });
    return () => {
      active = false;
    };
  }, []);

  const items: NewsRow[] = sheetRows
    ? sheetRows.slice(0, 6).map((r) => {
        const href = r.url || null;
        const external = Boolean(href && /^https?:\/\//i.test(href));
        return {
          badge: (isTh ? r.badge_th || r.badge_en : r.badge_en || r.badge_th) || r.date || 'NEWS',
          title: isTh ? r.title_th || r.title_en : r.title_en || r.title_th,
          desc: isTh ? r.desc_th || r.desc_en : r.desc_en || r.desc_th,
          href,
          cta: href ? (isTh ? r.cta_th || 'อ่านเพิ่มเติม' : r.cta_en || 'Read more') : null,
          external,
        };
      })
    : t.home.newsItems.slice(0, 3);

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
