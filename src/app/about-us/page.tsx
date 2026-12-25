'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Clock, Crown, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { EXECUTIVE_BOARD, HONORARY_MEMBERS } from '@/data/shared';

export default function AboutUsPage() {
  const { lang, t } = useLanguage();
  const isTh = lang === 'th';

  const president = EXECUTIVE_BOARD.find((m) => m.no === 1)!;
  const vicePresidents = EXECUTIVE_BOARD.filter((m) => m.no >= 2 && m.no <= 6);
  const directors = EXECUTIVE_BOARD.filter((m) => m.no >= 7);

  return (
    <div>
      {/* Bright Futuristic Lab Header */}
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            {t.about.kicker}
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.about.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{t.about.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Roles & Governance Term Summary (clean, purposeful — no meaningless role pill pile!) */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="glass-card rounded-2xl p-6 sm:p-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              <ShieldCheck className="h-4 w-4" />
              {t.about.rolesTitle}
            </div>
            <ul className="mt-4 space-y-3">
              {t.about.roles.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card flex flex-col justify-between rounded-2xl border-t-4 border-t-sky-600 p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                <Clock className="h-4 w-4" />
                {t.about.termTitle}
              </div>
              <div className="mt-3 font-display text-3xl font-bold text-slate-900">
                {isTh ? 'วาระละ 4 ปี' : '4-Year Board Term'}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.about.termBody}</p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-200/80 pt-5 text-center">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="font-mono-tech text-xl font-bold text-orange-600">{HONORARY_MEMBERS.length}</div>
                <div className="mt-0.5 text-[11px] font-medium text-slate-600">
                  {isTh ? 'กิตติมศักดิ์' : 'Honorary'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="font-mono-tech text-xl font-bold text-sky-700">{EXECUTIVE_BOARD.length}</div>
                <div className="mt-0.5 text-[11px] font-medium text-slate-600">
                  {isTh ? 'กรรมการบริหาร' : 'Board Members'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="font-mono-tech text-xl font-bold text-indigo-700">{isTh ? '4 ปี' : '4 Yrs'}</div>
                <div className="mt-0.5 text-[11px] font-medium text-slate-600">
                  {isTh ? 'วาระดำรงตำแหน่ง' : 'Board Term'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Structured Executive Governance Hierarchy */}
        <div id="committee" className="mt-14 scroll-mt-24 space-y-12">
          {/* Tier 0: Honorary Members & Advisors */}
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              <Award className="h-4 w-4" />
              {isTh ? 'สมาชิกกิตติมศักดิ์และที่ปรึกษาอาวุโส' : 'HONORARY MEMBERS & SENIOR ADVISORS'}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {HONORARY_MEMBERS.map((m, idx) => (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="glass-card rounded-2xl border-l-4 border-l-orange-500 p-6"
                >
                  <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
                    {isTh ? 'สมาชิกกิตติมศักดิ์' : 'Honorary Member'}
                  </div>
                  <div className="mt-1.5 font-display text-xl font-bold text-slate-900">{m.name}</div>
                  <div className="mt-1 text-sm text-slate-600">{isTh ? m.expertiseTh : m.expertiseEn}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Executive Board Hierarchy (President -> Vice Presidents -> Functional Directors) */}
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
              <Users className="h-4 w-4" />
              {isTh ? 'โครงสร้างคณะกรรมการบริหารสมาคม (11 ท่าน)' : 'EXECUTIVE BOARD HIERARCHY (11 MEMBERS)'}
            </div>

            {/* Tier 1: President */}
            <div className="mt-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card w-full max-w-md rounded-2xl border-t-4 border-t-sky-600 bg-gradient-to-b from-sky-50/70 to-white p-6 text-center shadow-sm"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-100/80 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-800">
                  <Crown className="h-3.5 w-3.5" />
                  {isTh ? president.roleTh : president.roleEn}
                </div>
                <div className="mt-3 font-display text-lg font-bold text-slate-900">{president.name}</div>
              </motion.div>
            </div>

            {/* Subtle vertical connector */}
            <div className="mx-auto my-2 h-6 w-px bg-slate-300" aria-hidden="true" />

            {/* Tier 2: Vice Presidents (5) */}
            <div>
              <div className="mb-3 text-center font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {isTh ? 'คณะอุปนายกสมาคม (5 ท่าน)' : 'VICE PRESIDENTS (5)'}
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                {vicePresidents.map((m, idx) => (
                  <motion.div
                    key={m.no}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.04 }}
                    className="glass-card glass-card-hover rounded-2xl border-t-2 border-t-indigo-500 p-4"
                  >
                    <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                      {isTh ? m.roleTh : m.roleEn}
                    </div>
                    <div className="mt-2 font-display text-sm font-bold leading-snug text-slate-900">{m.name}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Subtle vertical connector */}
            <div className="mx-auto my-2 h-6 w-px bg-slate-300" aria-hidden="true" />

            {/* Tier 3: Functional Directors (5) */}
            <div>
              <div className="mb-3 text-center font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {isTh
                  ? 'กรรมการบริหารและฝ่ายดำเนินงานหลัก (ปฏิบัติการ · ประชาสัมพันธ์ · นายทะเบียน · เหรัญญิก · เลขานุการ)'
                  : 'FUNCTIONAL DIRECTORS (OPERATIONS · PR · REGISTRAR · TREASURER · SECRETARY)'}
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                {directors.map((m, idx) => (
                  <motion.div
                    key={m.no}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.04 }}
                    className="glass-card glass-card-hover rounded-2xl border-t-2 border-t-slate-400 p-4"
                  >
                    <div className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                      {isTh ? m.roleTh : m.roleEn}
                    </div>
                    <div className="mt-2 font-display text-sm font-bold leading-snug text-slate-900">{m.name}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-slate-500">
              {isTh
                ? 'หมายเหตุ: คณะกรรมการบริหารสามารถแต่งตั้งคณะทำงานเฉพาะด้านเพิ่มเติม เช่น ฝ่ายวิชาการ ฝ่ายวิเทศสัมพันธ์ ปฏิคม และคณะกรรมการที่ปรึกษา ตามข้อบังคับสมาคม'
                : 'Note: Under HPA bylaws, the Executive Board also oversees Academic, International Affairs, Protocol, and Advisory working committees.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
