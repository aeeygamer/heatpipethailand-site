'use client';

import React from 'react';
import { Award, CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StiswbSubnav } from '@/components/StiswbSubnav';

export default function AwardsForHsStiswbPage() {
  const { t, lang } = useLanguage();
  const aw = t.stiswb.awards;

  const tierStyle: Record<string, string> = {
    gold: 'border-t-4 border-t-amber-500 bg-gradient-to-b from-amber-50/70 to-white',
    silver: 'border-t-4 border-t-slate-400 bg-gradient-to-b from-slate-100/70 to-white',
    bronze: 'border-t-4 border-t-orange-600 bg-gradient-to-b from-orange-50/70 to-white',
  };

  return (
    <div>
      <section className="border-b border-slate-200/80 bg-white/85 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
            HS-STISWB · BEST PAPER AWARDS
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {aw.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{aw.lead}</p>
          <p className="mt-2 max-w-3xl text-sm text-slate-500">
            {lang === 'th'
              ? 'เกณฑ์นี้ใช้ในงาน HS-STISWB 2026 เกณฑ์ของปี 2027 จะยืนยันบน hs.stiswb.org'
              : 'These are the HS-STISWB 2026 criteria. The 2027 criteria will be confirmed on hs.stiswb.org.'}
          </p>
        </div>
      </section>

      <StiswbSubnav />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {/* Scoring system */}
        <section className="glass-card rounded-2xl border-l-4 border-l-sky-600 p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold text-slate-900">{aw.scoringTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{aw.scoringBody}</p>
        </section>

        {/* Medal cards */}
        <section>
          <h2 className="font-display text-xl font-bold text-slate-900">{aw.medalsTitle}</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {aw.medals.map((m) => (
              <div key={m.tier} className={`glass-card rounded-2xl p-6 ${tierStyle[m.tier] || ''}`}>
                <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-slate-600">
                  <Award className="h-4 w-4 text-amber-600" />
                  {m.tier}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900">{m.label}</h3>
                <div className="mt-3 font-mono-tech text-2xl font-bold text-slate-900">{m.threshold}</div>
                <p className="mt-1.5 text-xs text-slate-600">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Special Recognition + Award Policy */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-600">
              <Star className="h-4 w-4" />
              {aw.specialTitle}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{aw.specialIntro}</p>
            <ul className="mt-4 space-y-2.5">
              {aw.specialCriteria.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              <ShieldCheck className="h-4 w-4" />
              {aw.policyTitle}
            </div>
            <div className="mt-4 space-y-4">
              {aw.policies.map((p) => (
                <div key={p.title} className="rounded-xl border border-slate-200 bg-white/80 p-4">
                  <div className="text-sm font-bold text-slate-900">{p.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
