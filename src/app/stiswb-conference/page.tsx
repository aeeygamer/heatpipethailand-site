'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Archive,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StiswbSubnav } from '@/components/StiswbSubnav';
import { STISWB_MEDIA } from '@/data/media';
import { CONTACT, EXTERNAL_LINKS, STISWB_2026_COMMITTEES, STISWB_TOPICS } from '@/data/shared';

export default function StiswbHubPage() {
  const { lang, t } = useLanguage();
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

  const docs2026 = [
    { label: lang === 'th' ? 'โปสเตอร์งานประชุม (Conference Flyer PDF)' : 'Download Conference Flyer (PDF)', url: EXTERNAL_LINKS.stiswb2026Flyer },
    { label: lang === 'th' ? 'คู่มือการส่งบทความ (Submission Guide PDF)' : 'Submission Guide (PDF)', url: EXTERNAL_LINKS.stiswb2026Guide },
    { label: lang === 'th' ? 'แบบฟอร์มบทความ (Template DOCX)' : 'Template Download (DOCX)', url: EXTERNAL_LINKS.stiswb2026TemplateDocx },
    { label: lang === 'th' ? 'แบบฟอร์มบทความ (Template PDF)' : 'Template Download (PDF)', url: EXTERNAL_LINKS.stiswb2026TemplatePdf },
    { label: 'EasyChair CFP (STISWB 2026)', url: EXTERNAL_LINKS.stiswb2026EasyChair },
    { label: lang === 'th' ? 'แบบฟอร์มเสนอชื่อผู้ทรงคุณวุฒิ (Suggested Reviewers)' : 'STISWB 2026 Suggested Reviewers Form', url: EXTERNAL_LINKS.stiswb2026ReviewersForm },
  ];

  const docs2025 = [
    { label: 'Paper Submission Guidelines (2025 PDF)', url: EXTERNAL_LINKS.stiswb2025Guidelines },
    { label: 'Paper Templates Folder (STISWB 2025)', url: EXTERNAL_LINKS.stiswb2025TemplatesFolder },
    { label: 'EasyChair CFP (STISWB 2025)', url: EXTERNAL_LINKS.stiswb2025EasyChair },
  ];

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
        {/* TOP SPOTLIGHT: LIVE 2027 PORTALS (OPTION A) */}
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
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-slate-400" /> {card.dates}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-slate-400" /> {card.venue}</span>
                </div>
                <div className="mt-5">
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white ${
                      card.tone === 'hot' ? 'bg-slate-900 hover:bg-orange-600' : 'bg-sky-600 hover:bg-sky-700'
                    }`}
                  >
                    {card.cta} <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ARCHIVED 2026 EDITION BANNER */}
        <section className="rounded-2xl border border-amber-300/80 bg-amber-50/80 p-5 sm:p-6">
          <div className="flex flex-wrap items-start gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
              <Archive className="h-3.5 w-3.5" />
              {t.stiswb.archiveBadge}
            </span>
            <p className="flex-1 text-sm leading-relaxed text-amber-950">{t.stiswb.archiveNotice}</p>
          </div>
        </section>

        {/* STISWB 2026 ABOUT + VENUE + IEJ */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-4">
                <img
                  src={STISWB_MEDIA.seal2026}
                  alt="STISWB 2026 Tsukuba Seal"
                  width={84}
                  height={88}
                  className="h-20 w-20 shrink-0 rounded-xl object-contain bg-white p-1 ring-1 ring-slate-200"
                />
                <div>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono-tech text-[11px] font-semibold text-slate-600">
                    2026 EDITION · TSUKUBA, JAPAN
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">{t.stiswb.about2026Title}</h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{t.stiswb.about2026Body1}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{t.stiswb.about2026Body2}</p>

              {/* IEJ Publication Callout */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
                <img
                  src={STISWB_MEDIA.iejBanner}
                  alt="International Energy Journal (IEJ)"
                  className="h-auto w-full max-w-xl rounded object-contain"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium text-slate-600">
                    {lang === 'th'
                      ? 'บทความที่ผ่านการคัดเลือกตีพิมพ์ใน International Energy Journal (IEJ — ฐานข้อมูล Scopus)'
                      : 'Selected STISWB 2026 Papers published in the International Energy Journal (IEJ), indexed by Scopus.'}
                  </p>
                  <a
                    href={EXTERNAL_LINKS.iejJournal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-orange-600"
                  >
                    rericjournal.ait.ac.th <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Important Dates Timeline */}
            <div className="glass-card rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-slate-900">{t.stiswb.timelineTitle}</h3>
              <ol className="mt-6 space-y-4">
                {t.stiswb.milestones2026.map((m, idx) => (
                  <motion.li
                    key={m.step}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-4 rounded-xl border border-slate-200/80 bg-white/90 p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono-tech text-xs font-bold text-white">
                      {m.step}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-mono-tech text-xs font-semibold text-sky-700">{m.date}</div>
                      <div className="mt-0.5 text-sm font-semibold text-slate-900">{m.label}</div>
                    </div>
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                  </motion.li>
                ))}
              </ol>

              {/* 4-Day Schedule */}
              <h4 className="mt-8 font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-500">
                {lang === 'th' ? 'กำหนดการ 4 วัน (มิถุนายน 2026)' : '4-Day Schedule (June 2026)'}
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {t.stiswb.schedule2026.map((s) => (
                  <div key={s.day} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <div className="font-mono-tech text-xs font-bold text-orange-600">{s.day}</div>
                    <div className="mt-1 text-sm font-bold text-slate-900">{s.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Venue + Downloads + Poster */}
          <div className="space-y-6 lg:col-span-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                {lang === 'th' ? 'สถานที่จัดงาน (2026)' : 'Conference Venue (2026)'}
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                Tsukuba International Congress Center (Epochal)
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                2-20-3 Takezono, Tsukuba City, Ibaraki Prefecture 305-0032, Japan
                <br />
                Phone: +81 29-861-0001
                <br />
                Contact: {CONTACT.conferencePhoneDisplay} ({CONTACT.conferenceContactPerson})
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={EXTERNAL_LINKS.epochalWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-sky-500"
                >
                  epochal.or.jp <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={EXTERNAL_LINKS.epochalMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-sky-500"
                >
                  Google Maps <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Downloads & EasyChair Links */}
            <div className="glass-card rounded-2xl p-5">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
                {lang === 'th' ? 'เอกสารและลิงก์ปี 2026' : 'STISWB 2026 Documents & Links'}
              </div>
              <ul className="mt-3 space-y-2">
                {docs2026.map((d) => (
                  <li key={d.url + d.label}>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-400 hover:text-sky-700"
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

              <div className="mt-5 border-t border-slate-200 pt-4">
                <div className="font-mono-tech text-[11px] font-semibold uppercase text-slate-500">
                  STISWB 2025 Reference Links
                </div>
                <ul className="mt-2 space-y-1.5">
                  {docs2025.map((d) => (
                    <li key={d.url}>
                      <a
                        href={d.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:underline"
                      >
                        <Download className="h-3.5 w-3.5" /> {d.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Archived 2026 Poster */}
            <div className="glass-card overflow-hidden rounded-2xl p-3">
              <img
                src={STISWB_MEDIA.poster2026}
                alt="STISWB 2026 Conference Poster"
                loading="lazy"
                className="h-auto w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </section>

        {/* SEARCHABLE / FILTERABLE 15 RESEARCH TOPICS */}
        <section id="topics" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                CALL FOR PAPERS · {STISWB_TOPICS.length} TRACKS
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
              { id: 'all', label: lang === 'th' ? `ทุกสาขา (${STISWB_TOPICS.length})` : `All Tracks (${STISWB_TOPICS.length})` },
              { id: 'energy', label: lang === 'th' ? 'พลังงานและสิ่งแวดล้อม' : 'Energy & Environment' },
              { id: 'mechanical', label: lang === 'th' ? 'เครื่องกล โยธา วัสดุ' : 'Mechanical, Civil & Materials' },
              { id: 'electrical', label: lang === 'th' ? 'ไฟฟ้าและเมคคาทรอนิกส์' : 'Electrical & Mechatronics' },
              { id: 'bio-chem', label: lang === 'th' ? 'เคมี เกษตร และอาหาร' : 'Chemical, Bio & Food' },
              { id: 'management-it', label: lang === 'th' ? 'คอมพิวเตอร์ ขนส่ง และนวัตกรรม' : 'Computing, Transport & Innovation' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTopicCat(tab.id)}
                className={`min-h-[38px] rounded-full px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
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
                    <span className="text-sm font-bold text-slate-900">{lang === 'th' ? tp.th : tp.en}</span>
                    {tp.addedIn && (
                      <span className="rounded-full bg-orange-50 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-orange-700 border border-orange-200">
                        {tp.addedIn}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{lang === 'th' ? tp.en : tp.th}</div>
                  {(tp.noteEn || tp.noteTh) && (
                    <div className="mt-1.5 text-[11px] leading-relaxed text-sky-800">
                      {lang === 'th' ? tp.noteTh : tp.noteEn}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PACKAGES COMPARISON (2026 ARCHIVE) */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-amber-600">
                {t.stiswb.archiveBadge}
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">{t.stiswb.packagesTitle}</h2>
            </div>
            <Link
              href="/stiswb-conference/registration/"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-orange-600"
            >
              {lang === 'th' ? 'ดูข้อมูลบัญชีและการโอนเงิน (2026)' : 'View full 2026 registration details'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {t.stiswb.packages.map((pkg, i) => (
              <div
                key={pkg.code}
                className={`glass-card rounded-2xl p-6 ${i === 1 ? 'border-t-4 border-t-sky-600' : 'border-t-4 border-t-slate-900'}`}
              >
                <div className="font-mono-tech text-xs font-semibold uppercase text-sky-700">{pkg.code}</div>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900">{pkg.title}</h3>
                <div className="mt-3 font-mono-tech text-3xl font-bold text-slate-900">{pkg.price}</div>
                <dl className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
                  <div>
                    <dt className="font-mono-tech text-[11px] uppercase text-slate-500">
                      {lang === 'th' ? 'ครอบคลุม' : 'Includes'}
                    </dt>
                    <dd className="text-slate-800">{pkg.includes}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tech text-[11px] uppercase text-slate-500">
                      {lang === 'th' ? 'ไม่รวม' : 'Excludes'}
                    </dt>
                    <dd className="text-slate-500">{pkg.excludes}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* DEDUPLICATED STISWB COMMITTEES */}
        <section>
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            ORGANIZING COMMITTEES (2026)
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
            {lang === 'th' ? 'คณะกรรมการจัดงาน STISWB' : 'International & Local Organizing Committees'}
          </h2>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {lang === 'th' ? 'คณะกรรมการระดับนานาชาติ (International Committee)' : 'International Organization Committee'}
              </h3>
              <ul className="mt-4 divide-y divide-slate-200/80">
                {STISWB_2026_COMMITTEES.international.map((c) => (
                  <li key={c.name} className="py-3">
                    <div className="text-sm font-bold text-slate-900">{c.name}</div>
                    <div className="text-xs text-slate-500">{c.affiliation}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
                {lang === 'th' ? 'คณะกรรมการดำเนินงาน (Local Organization Committee)' : 'STISWB Local Organization Committee'}
              </h3>
              <ul className="mt-4 divide-y divide-slate-200/80">
                {STISWB_2026_COMMITTEES.local.map((c) => (
                  <li key={c.name} className="py-3">
                    <div className="text-sm font-bold text-slate-900">{c.name}</div>
                    <div className="text-xs text-slate-500">{c.affiliation}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
