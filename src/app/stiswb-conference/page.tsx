'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Archive,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  ExternalLink,
  MapPin,
  Search,
  Sparkles,
  Ticket,
  Send,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StiswbSubnav } from '@/components/StiswbSubnav';
import { FLAGSHIP_2027, STISWB_TOPICS } from '@/data/shared';

export default function StiswbHubPage() {
  const { lang, t } = useLanguage();
  const isTh = lang === 'th';
  const [topicQuery, setTopicQuery] = useState('');
  const [topicCat, setTopicCat] = useState<string>('all');

  const filteredTopics = useMemo(() => {
    const q = topicQuery.trim().toLowerCase();
    return STISWB_TOPICS.filter((tp) => {
      const okCat = topicCat === 'all' || tp.category === topicCat;
      const okQ = !q || `${tp.code} ${tp.en} ${tp.th}`.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [topicQuery, topicCat]);

  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-slate-200/80 bg-white/85 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            {t.stiswb.hubKicker}
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.stiswb.hubTitle}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{t.stiswb.hubLead}</p>
        </div>
      </section>

      <StiswbSubnav />

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {/* 1. LIVE 2027 OFFICIAL PORTALS */}
        <section>
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
            <Sparkles className="h-3.5 w-3.5" />
            {t.home.flagshipKicker}
          </div>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {t.home.flagshipCards.map((card) => (
              <div
                key={card.id}
                className={`glass-card glass-card-hover rounded-2xl p-6 ${
                  card.tone === 'hot' ? 'border-t-4 border-t-orange-500' : 'border-t-4 border-t-sky-600'
                }`}
              >
                <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {card.badge}
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900">{card.acronym}</h2>
                <p className="mt-1 text-sm font-medium text-slate-700">{card.fullTitle}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-slate-400" /> {card.dates}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-slate-400" /> {card.venue}</span>
                  <span className="inline-flex items-center gap-1.5"><Ticket className="h-3.5 w-3.5 text-slate-400" /> {(card.id === 'hs-stiswb-2027' ? FLAGSHIP_2027.hsStiswb : FLAGSHIP_2027.stiswb)[isTh ? 'feeTh' : 'feeEn']}</span>
                  <a href={(card.id === 'hs-stiswb-2027' ? FLAGSHIP_2027.hsStiswb : FLAGSHIP_2027.stiswb).cfpUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-sky-700 underline-offset-2 hover:underline"><Send className="h-3.5 w-3.5 shrink-0" /> {(card.id === 'hs-stiswb-2027' ? FLAGSHIP_2027.hsStiswb : FLAGSHIP_2027.stiswb)[isTh ? 'submitTh' : 'submitEn']} ↗</a>
                </div>
                <div className="mt-5">
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-colors ${
                      card.tone === 'hot' ? 'bg-orange-600 hover:bg-orange-700' : 'bg-sky-600 hover:bg-sky-700'
                    }`}
                  >
                    {card.cta} <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. PERMANENT STISWB RESOURCES & HISTORICAL ARCHIVES */}
        <section>
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            {isTh ? 'คลังเอกสาร สถิติ และข้อมูลย้อนหลัง' : 'PERMANENT RESOURCES & EDITION ARCHIVES'}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
            {isTh ? 'เอกสารสืบเนื่อง สถิติบทความ และคลังงานปีที่ผ่านมา' : 'Proceedings, Statistics & Past Editions'}
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/stiswb-conference/proceedings/"
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl border-t-4 border-t-sky-600 p-5"
            >
              <div>
                <BookOpen className="h-6 w-6 text-sky-600" />
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900 group-hover:text-sky-700">
                  {t.nav.stiswbSub.proceedings.label}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{t.nav.stiswbSub.proceedings.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                {isTh ? 'เปิดคลัง PDF (15 เล่ม)' : 'Browse 15 PDF Volumes'} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/stiswb-conference/statistics/"
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl border-t-4 border-t-indigo-600 p-5"
            >
              <div>
                <BarChart3 className="h-6 w-6 text-indigo-600" />
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900 group-hover:text-sky-700">
                  {t.nav.stiswbSub.statistics.label}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{t.nav.stiswbSub.statistics.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                {isTh ? 'ดูกราฟสถิติ (1,466 บทความ)' : 'View Interactive Chart'} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/stiswb-conference/awards-for-hs-stiswb/"
              className="glass-card glass-card-hover group flex flex-col justify-between rounded-2xl border-t-4 border-t-orange-500 p-5"
            >
              <div>
                <Award className="h-6 w-6 text-orange-600" />
                <h3 className="mt-3 font-display text-lg font-bold text-slate-900 group-hover:text-sky-700">
                  {t.nav.stiswbSub.awards.label}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{t.nav.stiswbSub.awards.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                {isTh ? 'ดูเกณฑ์การให้คะแนน' : 'View Scoring Criteria'} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          {/* Clean Compact Past-Edition Archive Links (moved off main page body to avoid cluttering 2027!) */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <Link
              href="/archive/stiswb-2026/"
              className="glass-card glass-card-hover group flex items-center justify-between gap-4 rounded-2xl border border-amber-200/90 bg-amber-50/40 p-5"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                  <Archive className="h-3.5 w-3.5" /> {isTh ? 'คลังข้อมูลงานปี 2026' : '2026 EDITION · ARCHIVE'}
                </span>
                <div className="mt-1 font-display text-base font-bold text-slate-900 group-hover:text-sky-700">
                  {isTh ? 'คลังข้อมูล STISWB 2026 (ครั้งที่ 18 — สึคุบะ ญี่ปุ่น)' : 'STISWB 2026 Archive (18th Edition — Tsukuba, Japan)'}
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  {isTh ? 'กำหนดการ 4 วัน, สถานที่ Epochal, เอกสาร, โปสเตอร์, แพ็กเกจ และคณะกรรมการปี 2026' : 'Full 2026 schedule, Epochal venue, downloads, poster, packages & committees'}
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-amber-700 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/archive/stiswb-2025/conference-program/"
              className="glass-card glass-card-hover group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white/90 p-5"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <Archive className="h-3.5 w-3.5" /> {isTh ? 'คลังข้อมูลงานปี 2025' : '2025 EDITION · ARCHIVE'}
                </span>
                <div className="mt-1 font-display text-base font-bold text-slate-900 group-hover:text-sky-700">
                  {isTh ? 'คลังข้อมูล STISWB 2025 (ครั้งที่ 17 — เถาหยวนและไทเป ไต้หวัน)' : 'STISWB 2025 Archive (17th Edition — Taiwan)'}
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  {isTh ? 'กำหนดการประชุม, ตาราง PDF, คู่มือโรงแรม และข้อมูลลงทะเบียนปี 2025' : 'Program schedule, PDF timetable, local hotel guide & 2025 registration'}
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-700" />
            </Link>
          </div>
        </section>

        {/* 3. SEARCHABLE / FILTERABLE 16 RESEARCH TOPICS */}
        <section id="topics" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                STISWB 2027 TOPICS · {STISWB_TOPICS.length} TRACKS
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">{t.stiswb.topicsTitle}</h2>
            </div>
            <div className="relative w-full max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder={t.stiswb.topicsSearchPlaceholder}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { id: 'all', label: isTh ? `ทุกสาขา (${STISWB_TOPICS.length})` : `All Tracks (${STISWB_TOPICS.length})` },
              { id: 'energy', label: isTh ? 'พลังงานและสิ่งแวดล้อม' : 'Energy & Environment' },
              { id: 'mechanical', label: isTh ? 'เครื่องกล โยธา วัสดุ' : 'Mechanical, Civil & Materials' },
              { id: 'electrical', label: isTh ? 'ไฟฟ้าและเมคคาทรอนิกส์' : 'Electrical & Mechatronics' },
              { id: 'bio-chem', label: isTh ? 'เคมี เกษตร และอาหาร' : 'Chemical, Bio & Food' },
              { id: 'management-it', label: isTh ? 'คอมพิวเตอร์ ขนส่ง และนวัตกรรม' : 'Computing, Transport & Innovation' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTopicCat(tab.id)}
                className={`min-h-[38px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  topicCat === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTopics.map((tp) => (
              <div key={tp.code} className="glass-card glass-card-hover flex items-start gap-3.5 rounded-xl p-4">
                <span className="shrink-0 rounded-lg bg-gradient-to-br from-sky-600 to-indigo-600 px-2.5 py-1 font-mono-tech text-xs font-bold text-white">
                  {tp.code}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{isTh ? tp.th : tp.en}</span>
                    {tp.addedIn && (
                      <span className="rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-orange-700">
                        {tp.addedIn}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{isTh ? tp.en : tp.th}</div>
                  {(tp.noteEn || tp.noteTh) && (
                    <div className="mt-1.5 text-[11px] leading-relaxed text-sky-800">
                      {isTh ? tp.noteTh : tp.noteEn}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
