'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Atom, Flame, Snowflake, Thermometer, Zap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  HEAT_PIPE_TECHNOLOGIES,
  MultiHeatPipeShowcase,
  TechDiagram,
} from '@/components/MultiHeatPipeShowcase';

export default function TechnologiesPage() {
  const { lang } = useLanguage();
  const isTh = lang === 'th';

  const workingFluids = [
    {
      range: 'Cryogenic (< 120 K)',
      fluids: isTh ? 'ไนโตรเจนเหลว (N₂), ฮีเลียม, นีออน' : 'Liquid Nitrogen (N₂), Helium, Neon',
      use: isTh ? 'แม่เหล็กตัวนำยิ่งยวด, ดาราศาสตร์อวกาศ' : 'Superconducting magnets, space telescopes',
    },
    {
      range: 'Moderate (200 – 550 K)',
      fluids: isTh ? 'น้ำกลั่น, เอทานอล, เมทานอล, อะซิโตน, แอมโมเนีย' : 'Water, Ethanol, Methanol, Acetone, Ammonia',
      use: isTh ? 'อิเล็กทรอนิกส์, HVAC, แบตเตอรี่ EV, พลังงานแสงอาทิตย์' : 'Electronics, HVAC, EV batteries, solar thermal',
    },
    {
      range: 'High Temp (> 600 K)',
      fluids: isTh ? 'แนฟทาลีน, โซเดียมเหลว (Na), โพแทสเซียมเหลว (K)' : 'Naphthalene, Liquid Sodium (Na), Potassium (K)',
      use: isTh ? 'เตาอุตสาหกรรม, พลังงานความร้อนเข้มข้น, นิวเคลียร์' : 'Industrial furnaces, CSP solar, nuclear thermal',
    },
  ];

  return (
    <div>
      {/* Bright Futuristic Lab Header */}
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Thermometer className="h-3.5 w-3.5" />
            {isTh ? 'ความรู้พื้นฐานและเทคโนโลยีสองสถานะ' : 'TWO-PHASE HEAT TRANSFER TECHNOLOGIES'}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isTh
              ? 'ท่อความร้อนคืออะไร? & เทคโนโลยีท่อความร้อน 6 รูปแบบ'
              : 'Heat Pipe & Two-Phase Thermal Technologies'}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
            {isTh
              ? 'ท่อความร้อน (Heat Pipes) และเทอร์โมไซฟอน (Thermosyphons) เป็นอุปกรณ์ถ่ายเทความร้อนประสิทธิภาพสูงมากที่ทำงานด้วยวัฏจักรการเปลี่ยนสถานะสองเฟส (ระเหย–ควบแน่น) ภายในภาชนะปิดสุญญากาศ สามารถถ่ายเทความร้อนได้มากกว่าแท่งทองแดงตันหลายร้อยถึงหลายพันเท่าโดยไม่ต้องใช้ปั๊มไฟฟ้า'
              : 'Heat pipes and thermosyphons are ultra-efficient passive heat transfer devices operating on a sealed two-phase evaporation–condensation cycle. By harnessing latent heat of vaporization, they achieve effective thermal conductivities orders of magnitude higher than solid copper.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        {/* 3-Step Two-Phase Physics Primer */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="glass-card rounded-2xl border-t-4 border-t-orange-500 p-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              <Flame className="h-4 w-4" />
              {isTh ? '1. ส่วนระเหย (Evaporator)' : '1. Evaporator (Heat Absorption)'}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {isTh
                ? 'รับความร้อน (Q_in) จากแหล่งกำเนิดความร้อน ทำให้สารทำงานที่อยู่ในสถานะของเหลวดูดซับความร้อนแฝงและเปลี่ยนสถานะเป็นไอความดันสูงขึ้น'
                : 'Heat input (Q_in) vaporizes the working fluid, absorbing substantial latent heat of vaporization at near-isothermal temperature.'}
            </p>
          </div>

          <div className="glass-card rounded-2xl border-t-4 border-t-indigo-600 p-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <Zap className="h-4 w-4" />
              {isTh ? '2. การถ่ายเทไอ (Vapor Transport)' : '2. Adiabatic Vapor Flow'}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {isTh
                ? 'ความแตกต่างของความดันไอผลักให้ไอเคลื่อนที่ด้วยความเร็วสูงจากด้านร้อนไปยังด้านเย็นโดยแทบไม่สูญเสียอุณหภูมิระหว่างทาง'
                : 'A slight vapor pressure gradient drives vapor rapidly through the core or vapor line to the cooler condenser with minimal temperature drop.'}
            </p>
          </div>

          <div className="glass-card rounded-2xl border-t-4 border-t-sky-600 p-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
              <Snowflake className="h-4 w-4" />
              {isTh ? '3. ส่วนควบแน่นและไหลกลับ (Condenser)' : '3. Condenser & Liquid Return'}
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {isTh
                ? 'ไอคายความร้อน (Q_out) และกลั่นตัวกลับเป็นของเหลว จากนั้นไหลกลับสู่ส่วนระเหยด้วยแรงคาปิลลารี (ไส้พรุน), แรงโน้มถ่วง หรือแรงสั่นความดัน ครบวัฏจักรต่อเนื่อง'
                : 'Vapor releases latent heat (Q_out) and condenses back to liquid, returning to the evaporator via capillary wick, gravity, or pressure oscillation.'}
            </p>
          </div>
        </div>

        {/* Interactive 6-Technology Physics Simulator */}
        <MultiHeatPipeShowcase />

        {/* Individual Detailed Reference Cards (HP, TS, LHP, LTS, PHP, VC) */}
        <div>
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            {isTh ? 'เจาะลึกเทคโนโลยีทั้ง 6 ประเภท' : 'COMPLETE TECHNOLOGY DIRECTORY (HP · TS · LHP · LTS · PHP · VC)'}
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            {isTh ? 'เปรียบเทียบโครงสร้างและคุณสมบัติทางวิศวกรรม' : 'Architecture Breakdown & Comparison'}
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {HEAT_PIPE_TECHNOLOGIES.map((tech, idx) => (
              <motion.article
                key={tech.id}
                id={tech.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.05 }}
                className="glass-card glass-card-hover scroll-mt-24 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-900 px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-white">
                    {tech.code}
                  </span>
                  <span className="font-mono-tech text-xs font-semibold text-sky-700">
                    {isTh ? tech.drivingForceTh : tech.drivingForceEn}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                  {isTh ? `${tech.nameTh} (${tech.nameEn})` : `${tech.nameEn} (${tech.abbr})`}
                </h3>

                <div className="my-4 h-[126px] w-full rounded-xl border border-slate-200/80 bg-white/95 p-2">
                  <TechDiagram id={tech.id} large />
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {isTh ? tech.descTh : tech.descEn}
                </p>

                <dl className="mt-4 space-y-2 border-t border-slate-200/80 pt-3.5 text-xs">
                  <div className="flex gap-2">
                    <dt className="w-28 shrink-0 font-semibold text-slate-500">
                      {isTh ? 'โครงสร้าง:' : 'Structure:'}
                    </dt>
                    <dd className="text-slate-800">{isTh ? tech.wickTh : tech.wickEn}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-28 shrink-0 font-semibold text-slate-500">
                      {isTh ? 'มุมวาง:' : 'Orientation:'}
                    </dt>
                    <dd className="text-slate-800">{isTh ? tech.gravityTh : tech.gravityEn}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-28 shrink-0 font-semibold text-slate-500">
                      {isTh ? 'การใช้งาน:' : 'Applications:'}
                    </dt>
                    <dd className="text-slate-800">{isTh ? tech.appsTh : tech.appsEn}</dd>
                  </div>
                </dl>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Working Fluids Temperature Regimes */}
        <div className="glass-card rounded-3xl p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-700">
            <Atom className="h-4 w-4" />
            {isTh ? 'สารทำงานตามช่วงอุณหภูมิ (Working Fluids)' : 'TYPICAL WORKING FLUIDS BY TEMPERATURE REGIME'}
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {workingFluids.map((wf) => (
              <div key={wf.range} className="rounded-2xl border border-slate-200/80 bg-white/90 p-5">
                <div className="font-mono-tech text-xs font-bold text-sky-700">{wf.range}</div>
                <div className="mt-2 font-display text-base font-bold text-slate-900">{wf.fluids}</div>
                <div className="mt-1.5 text-xs leading-relaxed text-slate-600">{wf.use}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
            <p className="text-sm text-slate-600">
              {isTh
                ? 'สนใจความร่วมมือด้านวิจัย ฝึกอบรม หรือแลกเปลี่ยนองค์ความรู้กับเครือข่ายนักวิจัยท่อความร้อนประเทศไทย?'
                : 'Interested in thermal research collaborations, technical workshops, or joining HPA Thailand?'}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/about-us/"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white hover:bg-sky-700"
              >
                {isTh ? 'รู้จักสมาคม HPA' : 'About HPA Thailand'} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact-us/"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 text-xs font-semibold text-slate-800 hover:border-sky-500"
              >
                {isTh ? 'ติดต่อสมาคม' : 'Contact Us'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
