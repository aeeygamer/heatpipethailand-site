'use client';

import React from 'react';
import Link from 'next/link';
import { Archive, Award, Calendar, CheckCircle2, ExternalLink, FileText, MapPin, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StiswbSubnav } from '@/components/StiswbSubnav';
import { STISWB_MEDIA } from '@/data/media';
import { CONTACT, EXTERNAL_LINKS, FLAGSHIP_2027 } from '@/data/shared';

export default function HighSchoolStiswbPage() {
  const { lang, t } = useLanguage();
  const hs = t.stiswb.hs2026;

  const docs = [
    { label: lang === 'th' ? 'โปสเตอร์งานประชุม (Conference Flyer PDF)' : 'Download Conference Flyer (PDF)', url: EXTERNAL_LINKS.stiswb2026Flyer },
    { label: lang === 'th' ? 'คู่มือการส่งบทความ (Submission Guide PDF)' : 'Submission Guide (PDF)', url: EXTERNAL_LINKS.hs2026Guide },
    { label: lang === 'th' ? 'แบบฟอร์มบทความ (Template DOCX)' : 'Template Download (DOCX)', url: EXTERNAL_LINKS.hs2026TemplateDocx },
    { label: lang === 'th' ? 'แบบฟอร์มบทความ (Template PDF)' : 'Template Download (PDF)', url: EXTERNAL_LINKS.hs2026TemplatePdf },
    { label: 'EasyChair CFP (HS-STISWB 2026)', url: EXTERNAL_LINKS.hs2026EasyChair },
  ];

  return (
    <div>
      <section className="border-b border-slate-200/80 bg-white/85 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            HIGH SCHOOL INTERNATIONAL RESEARCH FORUM
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {hs.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{hs.lead}</p>
        </div>
      </section>

      <StiswbSubnav />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {/* LIVE 2027 HS-STISWB PORTAL */}
        <section className="glass-card rounded-2xl border-t-4 border-t-sky-600 p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                <Sparkles className="h-3.5 w-3.5" />
                {lang === 'th' ? 'เว็บไซต์งานปี 2027 เปิดใช้งานแล้ว' : '2027 edition · Official website'}
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                HS-STISWB 2027 ({lang === 'th' ? FLAGSHIP_2027.hsStiswb.editionTh : FLAGSHIP_2027.hsStiswb.edition}) — {lang === 'th' ? FLAGSHIP_2027.hsStiswb.venueTh : FLAGSHIP_2027.hsStiswb.venueEn}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {lang === 'th' ? FLAGSHIP_2027.hsStiswb.datesTh : FLAGSHIP_2027.hsStiswb.datesEn}
              </p>
              <p className="mt-0.5 text-sm text-slate-600">
                {lang === 'th' ? FLAGSHIP_2027.hsStiswb.feeTh : FLAGSHIP_2027.hsStiswb.feeEn}
              </p>
            </div>
            <a
              href={FLAGSHIP_2027.hsStiswb.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-sky-600 px-5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              {lang === 'th' ? 'เข้าสู่เว็บไซต์ hs.stiswb.org' : 'Open hs.stiswb.org'} <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* ARCHIVE BADGE */}
        <div className="rounded-2xl border border-amber-300/80 bg-amber-50/80 p-4 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase text-white">
            <Archive className="h-3.5 w-3.5" />
            {t.stiswb.archiveBadge}
          </span>
          <span className="text-sm text-amber-950">
            {lang === 'th'
              ? 'ข้อมูลด้านล่างเป็นคลังอ้างอิงของงาน HS-STISWB 2026 ครั้งที่ 2 ณ เมืองสึคุบะ ประเทศญี่ปุ่น'
              : 'Archived details from the 2nd HS-STISWB 2026 at Tsukuba International Congress Center, Japan.'}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-4">
                <img
                  src={STISWB_MEDIA.hsSeal2026}
                  alt="HS-STISWB 2026 Tsukuba Seal"
                  width={88}
                  height={88}
                  className="h-22 w-22 shrink-0 rounded-xl bg-white p-1 object-contain ring-1 ring-slate-200"
                />
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {lang === 'th' ? 'วัตถุประสงค์หลัก (Objectives)' : 'Program Objectives'}
                  </h2>
                  <p className="text-xs text-slate-500">2nd HS-STISWB 2026 · 14–17 June 2026 · Epochal Tsukuba</p>
                </div>
              </div>
              <ul className="mt-5 space-y-3">
                {hs.objectives.map((o, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/stiswb-conference/awards-for-hs-stiswb/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  <Award className="h-4 w-4" />
                  {lang === 'th' ? 'อ่านเกณฑ์รางวัล HS-STISWB' : 'HS-STISWB Award Guidelines'}
                </Link>
                <Link
                  href="/stiswb-conference/proceedings/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:border-sky-500"
                >
                  {lang === 'th' ? 'ดาวน์โหลด Proceedings ย้อนหลัง' : 'Previous Proceedings'}
                </Link>
              </div>
            </div>

            {/* Milestones */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-slate-900">
                {lang === 'th' ? 'กำหนดการสำคัญ HS-STISWB 2026' : 'HS-STISWB 2026 Important Dates'}
              </h3>
              <ol className="mt-4 space-y-3">
                {hs.milestones.map((m) => (
                  <li key={m.step} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-600 font-mono-tech text-xs font-bold text-white">
                      {m.step}
                    </span>
                    <div>
                      <div className="font-mono-tech text-xs font-semibold text-sky-700">{m.date}</div>
                      <div className="text-sm font-semibold text-slate-900">{m.label}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                {lang === 'th' ? 'เอกสารดาวน์โหลด (2026)' : 'HS-STISWB 2026 Downloads'}
              </div>
              <ul className="mt-3 space-y-2">
                {docs.map((d) => (
                  <li key={d.url + d.label}>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-sky-400 hover:text-sky-700"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileText className="h-4 w-4 shrink-0 text-sky-600" />
                        {d.label}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-5 text-xs text-slate-600 space-y-2">
              <div className="font-mono-tech font-semibold uppercase text-slate-500">Venue & Contact (2026)</div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <span>Tsukuba International Congress Center (Epochal), 2-20-3 Takezono, Tsukuba, Ibaraki 305-0032, Japan</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-orange-500" />
                <span>14–17 June 2026</span>
              </div>
              <div className="pt-2 border-t border-slate-200">
                Contact: {CONTACT.conferencePhoneDisplay} ({lang === 'th' ? CONTACT.conferenceContactPersonTh : CONTACT.conferenceContactPerson}) · {CONTACT.email}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
