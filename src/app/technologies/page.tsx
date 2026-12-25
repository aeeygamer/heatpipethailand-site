'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Atom,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Factory,
  Flame,
  Rocket,
  Snowflake,
  Table2,
  Thermometer,
  XCircle,
  AlertCircle,
  Zap,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  HEAT_PIPE_TECHNOLOGIES,
  MultiHeatPipeShowcase,
} from '@/components/MultiHeatPipeShowcase';

export default function TechnologiesPage() {
  const { lang } = useLanguage();
  const isTh = lang === 'th';

  const applications = [
    {
      icon: Cpu,
      accent: 'from-sky-500 to-cyan-500',
      iconBg: 'bg-sky-100 text-sky-700',
      tags: ['HP', 'VC', 'LHP'],
      title: isTh ? 'ศูนย์ข้อมูล AI และอิเล็กทรอนิกส์ความหนาแน่นสูง' : 'AI Data Centers & High-Flux Electronics',
      desc: isTh
        ? 'ลดจุดร้อนเฉพาะจุด (Hotspot) บนชิป GPU/CPU, เซิร์ฟเวอร์, โคมไฟ LED กำลังสูง และอุปกรณ์โทรคมนาคม 5G'
        : 'Spreading concentrated heat flux from AI/GPU chips, server blades, high-power LEDs, and 5G telecom hardware.',
    },
    {
      icon: BatteryCharging,
      accent: 'from-emerald-500 to-teal-500',
      iconBg: 'bg-emerald-100 text-emerald-700',
      tags: ['PHP', 'HP', 'VC'],
      title: isTh ? 'แบตเตอรี่รถ EV และอิเล็กทรอนิกส์กำลัง' : 'EV Batteries & Power Electronics',
      desc: isTh
        ? 'ควบคุมอุณหภูมิเซลล์แบตเตอรี่ให้สม่ำเสมอ เพิ่มความปลอดภัยและอายุการใช้งาน พร้อมระบายความร้อนโมดูล IGBT/Inverter'
        : 'Maintaining uniform battery pack temperatures and cooling high-current traction inverters and IGBT modules.',
    },
    {
      icon: Rocket,
      accent: 'from-indigo-500 to-violet-500',
      iconBg: 'bg-indigo-100 text-indigo-700',
      tags: ['LHP', 'HP', 'PHP'],
      title: isTh ? 'อวกาศ ดาวเทียม และอากาศยาน' : 'Aerospace & Satellite Thermal Control',
      desc: isTh
        ? 'ทำงานโดยไม่ต้องใช้ปั๊มไฟฟ้า ไม่มีชิ้นส่วนเคลื่อนไหว ทนทานต่อสภาวะไร้น้ำหนักและส่งความร้อนสู่แผงรังสีระยะไกล'
        : 'Passive, zero-moving-parts thermal buses operating in microgravity to transport heat from payloads to radiators.',
    },
    {
      icon: Factory,
      accent: 'from-orange-500 to-rose-500',
      iconBg: 'bg-orange-100 text-orange-700',
      tags: ['TS', 'LTS', 'HP'],
      title: isTh ? 'กู้คืนความร้อนทิ้งอุตสาหกรรมและระบบ HVAC' : 'Industrial Waste-Heat Recovery & HVAC',
      desc: isTh
        ? 'เครื่องแลกเปลี่ยนความร้อนแบบเทอร์โมไซฟอนสำหรับเตาอุตสาหกรรม ระบบลดความชื้นประหยัดพลังงาน และแผงพลังงานแสงอาทิตย์'
        : 'Thermosyphon heat exchangers for industrial flue gas recovery, energy-saving HVAC dehumidification, and solar collectors.',
    },
  ];

  const workingFluids = [
    {
      range: isTh ? 'ความเย็นยิ่งยวด (4 – 200 K)' : 'Cryogenic (4 – 200 K)',
      accent: 'border-t-cyan-500',
      fluids: isTh ? 'ฮีเลียม (2–4 K), นีออน (27–37 K), ไนโตรเจนเหลว (70–103 K), มีเทน (91–150 K)' : 'Helium (2–4 K), Neon (27–37 K), Nitrogen (70–103 K), Methane (91–150 K)',
      use: isTh ? 'แม่เหล็กตัวนำยิ่งยวด, เซนเซอร์อินฟราเรด, ดาราศาสตร์อวกาศ' : 'Superconducting magnets, infrared sensors, space telescopes',
    },
    {
      range: isTh ? 'อุณหภูมิปานกลาง (200 – 550 K)' : 'Moderate Temperature (200 – 550 K)',
      accent: 'border-t-sky-600',
      fluids: isTh ? 'แอมโมเนีย (213–373 K), อะซิโตน (273–393 K), เอทานอล/เมทานอล (273–403 K), น้ำบริสุทธิ์ (303–473 K)' : 'Ammonia (213–373 K), Acetone (273–393 K), Ethanol/Methanol (273–403 K), Water (303–473 K)',
      use: isTh ? 'อิเล็กทรอนิกส์ (Cu–H₂O), ระบบปรับอากาศ HVAC, แบตเตอรี่ EV, พลังงานแสงอาทิตย์' : 'Electronics (Cu–H₂O), HVAC recovery, EV batteries, solar thermal',
    },
    {
      range: isTh ? 'อุณหภูมิสูง (> 600 K)' : 'High Temperature (> 600 K)',
      accent: 'border-t-orange-500',
      fluids: isTh ? 'แนฟทาลีน (400–620 K), โพแทสเซียมเหลว (773–1,273 K), โซเดียมเหลว (873–1,473 K), ลิเทียม (1,273–2,073 K)' : 'Naphthalene (400–620 K), Potassium (773–1,273 K), Sodium (873–1,473 K), Lithium (1,273–2,073 K)',
      use: isTh ? 'เตาหลอมอุตสาหกรรม, กังหันความร้อน, พลังงานความร้อนเข้มข้น และนิวเคลียร์' : 'Industrial furnaces, concentrated solar power (CSP), nuclear thermal systems',
    },
  ];

  return (
    <div>
      {/* 1. COMPACT EDITORIAL HEADER + INLINE 3-STEP TWO-PHASE CYCLE */}
      <section className="border-b border-slate-200/80 bg-gradient-to-br from-white via-sky-50/45 to-orange-50/30 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/90 px-3 py-1 font-mono-tech text-xs font-bold uppercase tracking-wider text-sky-700">
            <Thermometer className="h-3.5 w-3.5" />
            {isTh ? 'เทคโนโลยีการถ่ายเทความร้อนสองสถานะ' : 'TWO-PHASE HEAT TRANSFER TECHNOLOGIES'}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isTh
              ? 'ท่อความร้อนและเทคโนโลยีสองสถานะ 6 รูปแบบ'
              : 'Heat Pipe & Two-Phase Thermal Technologies'}
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {isTh
              ? 'อุปกรณ์ถ่ายเทความร้อนแบบพาสซีฟประสิทธิภาพสูงที่อาศัยความร้อนแฝงจากการเปลี่ยนสถานะ (ระเหย–ควบแน่น) ภายในระบบปิดสุญญากาศ ทำให้มีค่าการนำความร้อนประสิทธิผลสูงกว่าโลหะแข็งอย่างทองแดงหลายร้อยถึงหลายพันเท่าโดยไม่ต้องใช้ปั๊มไฟฟ้า'
              : 'Passive two-phase heat transfer devices utilizing latent heat of vaporization and condensation inside a sealed evacuated enclosure, achieving effective thermal conductivities orders of magnitude higher than solid copper without mechanical pumps.'}
          </p>

          {/* Compact 3-Step Two-Phase Physics Strip (No giant stacked wall on mobile!) */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl border border-orange-200/80 bg-white/90 p-3.5 shadow-xs">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                <Flame className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-orange-700">
                  {isTh ? '1. ระเหย (Evaporator)' : '1. Evaporation (Q_in)'}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {isTh ? 'สารทำงานดูดซับความร้อนแฝงและเปลี่ยนสถานะเป็นไอ' : 'Working fluid absorbs latent heat and vaporizes.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-indigo-200/80 bg-white/90 p-3.5 shadow-xs">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                <Zap className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-indigo-700">
                  {isTh ? '2. ถ่ายเทไอ (Vapor Flow)' : '2. Vapor Transport'}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {isTh ? 'ความต่างความดันผลักไอไปยังด้านเย็นด้วยอุณหภูมิเกือบคงที่' : 'Pressure gradient drives vapor to condenser near-isothermally.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-sky-200/80 bg-white/90 p-3.5 shadow-xs">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                <Snowflake className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-sky-700">
                  {isTh ? '3. ควบแน่นและไหลกลับ' : '3. Condensation & Return'}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {isTh ? 'คายความร้อนแฝงแล้วไหลกลับด้วยแรงคาปิลลารี แรงโน้มถ่วง หรือแรงสั่น' : 'Releases latent heat and returns via wick, gravity, or oscillation.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SINGLE UNIFIED INTERACTIVE LAB VIEWER (No duplicate 6 cards!) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <MultiHeatPipeShowcase />
      </section>

      {/* 3. ENGINEERING COMPARISON MATRIX (Soft Sky Tint Band) */}
      <section className="border-y border-sky-200/70 bg-gradient-to-b from-sky-50/85 to-indigo-50/40 py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-sky-800">
            <Table2 className="h-4 w-4" />
            {isTh ? 'ตารางเปรียบเทียบทางวิศวกรรมทั้ง 6 เทคโนโลยี' : 'ENGINEERING COMPARISON MATRIX'}
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
            {isTh ? 'เลือกใช้เทคโนโลยีท่อความร้อนให้เหมาะกับงาน' : 'Comparing Two-Phase Architectures Side by Side'}
          </h2>
          <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
            {isTh
              ? 'สรุปกลไกการขับเคลื่อน การใช้ไส้พรุน ความสามารถต้านแรงโน้มถ่วง และระยะส่งความร้อนมาตรฐาน (เลื่อนตารางด้านข้างได้บนมือถือ)'
              : 'Summary of driving mechanisms, wick requirements, anti-gravity capability, and typical transport distances.'}
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/90 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 font-mono-tech text-[11px] uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-4 py-3.5">{isTh ? 'เทคโนโลยี' : 'Technology'}</th>
                    <th className="px-4 py-3.5">{isTh ? 'แรงขับเคลื่อนหลัก' : 'Driving Force'}</th>
                    <th className="px-4 py-3.5">{isTh ? 'ไส้พรุน (Wick)' : 'Wick'}</th>
                    <th className="px-4 py-3.5">{isTh ? 'ต้านแรงโน้มถ่วง' : 'Anti-Gravity'}</th>
                    <th className="px-4 py-3.5">{isTh ? 'ระยะส่งความร้อน' : 'Typical Distance'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {HEAT_PIPE_TECHNOLOGIES.map((tech) => (
                    <tr key={tech.id} className="hover:bg-sky-50/40">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-white">
                            {tech.abbr}
                          </span>
                          <span className="font-bold text-slate-900">{isTh ? tech.nameTh : tech.nameEn}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {isTh ? tech.drivingForceTh : tech.drivingForceEn}
                      </td>
                      <td className="px-4 py-3.5">
                        {tech.wickRequired === 'yes' ? (
                          <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                            {isTh ? 'ใช้ตลอดแนวท่อ' : 'Full-length'}
                          </span>
                        ) : tech.wickRequired === 'partial' ? (
                          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
                            {isTh ? 'เฉพาะส่วนระเหย' : 'Evaporator only'}
                          </span>
                        ) : (
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                            {isTh ? 'ไม่ใช้ไส้พรุน' : 'Wickless'}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        {tech.antiGravity === 'yes' ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            {isTh ? 'ได้' : 'Yes'}
                          </span>
                        ) : tech.antiGravity === 'conditional' ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {isTh ? 'ตามเงื่อนไข' : 'Conditional'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
                            <XCircle className="h-4 w-4 shrink-0" />
                            {isTh ? 'ไม่ได้ (ต้องมี g)' : 'No (Gravity)'}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-mono-tech font-semibold text-slate-800">
                        {isTh ? tech.distanceTh : tech.distanceEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL-WORLD ENGINEERING APPLICATIONS + WORKING FLUIDS */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div>
          <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-orange-600">
            {isTh ? 'การประยุกต์ใช้งานจริงในอุตสาหกรรมและอวกาศ' : 'REAL-WORLD ENGINEERING APPLICATIONS'}
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
            {isTh ? 'ท่อความร้อนถูกนำไปใช้งานจริงที่ไหนบ้าง?' : 'Where Two-Phase Thermal Systems Power Modern Engineering'}
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {applications.map((app) => {
              const Icon = app.icon;
              return (
                <article
                  key={app.title}
                  className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${app.accent}`} />
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${app.iconBg}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="flex gap-1">
                      {app.tags.map((tg) => (
                        <span
                          key={tg}
                          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-slate-700"
                        >
                          {tg}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-bold leading-snug text-slate-900">
                    {app.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{app.desc}</p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Working Fluids Temperature Regimes (Accurate Textbook Ranges) */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-indigo-700">
            <Atom className="h-4 w-4" />
            {isTh ? 'สารทำงานตามช่วงอุณหภูมิใช้งาน (Working Fluids)' : 'WORKING FLUIDS BY OPERATING TEMPERATURE REGIME'}
          </div>
          <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
            {isTh
              ? 'การเลือกสารทำงานต้องคำนึงถึงช่วงอุณหภูมิใช้งาน ความเข้ากันได้ทางเคมีกับวัสดุผนังท่อ (Compatibility) เพื่อป้องกันก๊าซไม่ควบแน่น (NCG) และค่า Merit Number'
              : 'Working fluid selection requires matching the operating temperature band, container chemical compatibility (preventing non-condensable gas generation), and liquid transport Merit number.'}
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {workingFluids.map((wf) => (
              <div key={wf.range} className={`rounded-2xl border border-slate-200/80 border-t-4 bg-slate-50/60 p-5 ${wf.accent}`}>
                <div className="font-mono-tech text-xs font-bold text-sky-800">{wf.range}</div>
                <div className="mt-2 text-sm font-bold leading-relaxed text-slate-900">{wf.fluids}</div>
                <div className="mt-1.5 text-xs leading-relaxed text-slate-600">{wf.use}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
            <p className="text-sm text-slate-600">
              {isTh
                ? 'สนใจความร่วมมือด้านวิจัย ฝึกอบรม หรือปรึกษาด้านวิศวกรรมท่อความร้อนกับเครือข่ายสมาคม สทรร?'
                : 'Interested in heat pipe R&D collaboration, technical training, or connecting with HPA Thailand experts?'}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/about-us/"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-sky-600 px-5 text-xs font-semibold text-white hover:bg-sky-700"
              >
                {isTh ? 'รู้จักสมาคม สทรร' : 'About HPA Thailand'} <ArrowRight className="h-3.5 w-3.5" />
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
