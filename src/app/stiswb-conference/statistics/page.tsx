'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { BarChart3, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StiswbSubnav } from '@/components/StiswbSubnav';
import { STISWB_MEDIA } from '@/data/media';
import { STISWB_STATISTICS } from '@/data/shared';

export default function StatisticsPage() {
  const { lang, t } = useLanguage();
  const [viewMode, setViewMode] = useState<'interactive' | 'original'>('interactive');

  const completed = STISWB_STATISTICS.filter((d) => typeof d.papers === 'number');
  const totalPapers = completed.reduce((sum, d) => sum + (d.papers || 0), 0);
  const peak = completed.reduce((best, d) => ((d.papers || 0) > (best.papers || 0) ? d : best), completed[0]);
  const avg = Math.round(totalPapers / completed.length);

  const chartData = completed.map((d) => ({
    ...d,
    papersNum: d.papers || 0,
  }));

  return (
    <div>
      <section className="border-b border-slate-200/80 bg-white/85 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            ACCEPTED PAPERS ANALYTICS · 2009–2026
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.stiswb.statistics.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{t.stiswb.statistics.lead}</p>
        </div>
      </section>

      <StiswbSubnav />

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        {/* KPI Row */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="glass-card rounded-2xl p-5">
            <div className="font-mono-tech text-[11px] font-semibold uppercase text-sky-700">
              {lang === 'th' ? 'บทความสะสมทั้งหมด' : 'Total Accepted Papers'}
            </div>
            <div className="mt-2 font-mono-tech text-3xl font-bold text-slate-900">{totalPapers.toLocaleString()}</div>
            <div className="mt-1 text-xs text-slate-500">STISWB I (2009) – XVII (2025)</div>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="font-mono-tech text-[11px] font-semibold uppercase text-orange-600">
              {lang === 'th' ? 'สถิติสูงสุดต่อปี' : 'Peak Edition'}
            </div>
            <div className="mt-2 font-mono-tech text-3xl font-bold text-slate-900">{peak.papers}</div>
            <div className="mt-1 text-xs text-slate-500">{peak.edition} ({peak.year}) · {peak.location}</div>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="font-mono-tech text-[11px] font-semibold uppercase text-indigo-600">
              {lang === 'th' ? 'ค่าเฉลี่ยต่อครั้ง' : 'Average Per Edition'}
            </div>
            <div className="mt-2 font-mono-tech text-3xl font-bold text-slate-900">{avg}</div>
            <div className="mt-1 text-xs text-slate-500">{lang === 'th' ? 'บทความ / การประชุม' : 'papers / conference'}</div>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="font-mono-tech text-[11px] font-semibold uppercase text-slate-500">
              {lang === 'th' ? 'รุ่นที่ 18 (ปี 2026)' : 'STISWB XVIII (2026)'}
            </div>
            <div className="mt-2 font-mono-tech text-xl font-bold text-slate-900">
              {lang === 'th' ? 'กำลังสรุปผล' : 'In Process'}
            </div>
            <div className="mt-1 text-xs text-slate-500">Tsukuba, Japan</div>
          </div>
        </div>

        {/* Chart Toggle Card */}
        <div className="glass-card rounded-2xl p-5 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                {lang === 'th' ? 'จำนวนบทความที่ได้รับการตอบรับรายปี (2009–2025)' : 'Accepted Papers per STISWB Conference (2009–2025)'}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === 'th' ? 'เลื่อนเมาส์หรือแตะที่แท่งกราฟเพื่อดูสถานที่จัดและจำนวนบทความ' : 'Hover or tap any bar to inspect host location and exact paper count.'}
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                  viewMode === 'interactive' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                {t.stiswb.statistics.toggleInteractive}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('original')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold cursor-pointer ${
                  viewMode === 'original' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                {t.stiswb.statistics.toggleOriginal}
              </button>
            </div>
          </div>

          {viewMode === 'interactive' ? (
            <div className="h-[360px] w-full sm:h-[420px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 12, right: 16, left: 0, bottom: 32 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 12, fill: '#475569' }}
                    angle={-35}
                    textAnchor="end"
                    height={52}
                  />
                  <YAxis tick={{ fontSize: 12, fill: '#475569' }} />
                  <Tooltip
                    cursor={{ fill: 'rgba(2, 132, 199, 0.08)' }}
                    content={({ active, payload }) => {
                      if (!active || !payload || !payload.length) return null;
                      const d = payload[0].payload as (typeof chartData)[number];
                      return (
                        <div className="rounded-xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur-md">
                          <div className="font-mono-tech text-xs font-bold text-sky-700">
                            {d.edition} ({d.year})
                          </div>
                          <div className="mt-0.5 text-sm font-semibold text-slate-900">{d.location}</div>
                          <div className="mt-1 font-mono-tech text-lg font-bold text-orange-600">
                            {d.papersNum} {lang === 'th' ? 'บทความ' : 'papers'}
                          </div>
                          {d.note && <div className="mt-0.5 text-xs text-slate-500">{d.note}</div>}
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="papersNum" radius={[6, 6, 0, 0]} maxBarSize={42} isAnimationActive={false}>
                    {chartData.map((entry) => (
                      <Cell
                        key={entry.year}
                        fill={
                          entry.papersNum >= 140
                            ? '#f97316'
                            : entry.papersNum >= 90
                            ? '#4f46e5'
                            : '#0284c7'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3">
              <img
                src={STISWB_MEDIA.statisticsChartOriginal}
                alt="Original STISWB Accepted Papers Bar Chart (2009–2025)"
                className="mx-auto h-auto max-w-full rounded-lg"
              />
            </div>
          )}
        </div>

        {/* Full Year-by-Year Responsive Breakdown */}
        <div className="glass-card overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/90 font-mono-tech text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">{lang === 'th' ? 'ปี' : 'Year'}</th>
                  <th className="px-5 py-3.5">{lang === 'th' ? 'ครั้งที่' : 'Edition'}</th>
                  <th className="px-5 py-3.5">{lang === 'th' ? 'สถานที่จัดงาน' : 'Location'}</th>
                  <th className="px-5 py-3.5 text-right">{lang === 'th' ? 'จำนวนบทความ' : 'Accepted Papers'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {STISWB_STATISTICS.map((row) => (
                  <tr key={row.year} className="hover:bg-sky-50/40">
                    <td className="px-5 py-3 font-mono-tech font-semibold text-slate-900">{row.year}</td>
                    <td className="px-5 py-3 font-semibold text-slate-800">{row.edition}</td>
                    <td className="px-5 py-3 text-slate-600">
                      {row.location}
                      {row.note && <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">{row.note}</span>}
                    </td>
                    <td className="px-5 py-3 text-right font-mono-tech font-bold text-slate-900">
                      {typeof row.papers === 'number' ? `${row.papers}` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
