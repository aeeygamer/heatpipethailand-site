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
  ShieldCheck,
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

  const coreBenefits = [
    {
      icon: Zap,
      title: isTh ? 'ถ่ายเทความร้อนสูงโดยไม่ใช้พลังงานภายนอก' : 'Passive, Zero-Power Operation',
      desc: isTh
        ? 'ทำงานด้วยความร้อนแฝงของการเปลี่ยนสถานะโดยไม่ต้องใช้ปั๊มหรือชิ้นส่วนเคลื่อนไหว ช่วยประหยัดพลังงานและมีความน่าเชื่อถือสูง'
        : 'Driven by latent heat of phase change with no mechanical pumps or moving parts, ensuring energy efficiency and long-term reliability.',
    },
    {
      icon: Thermometer,
      title: isTh ? 'กระจายอุณหภูมิสม่ำเสมอ ลดจุดร้อนเฉพาะจุด' : 'Near-Isothermal Temperature Uniformity',
      desc: isTh
        ? 'ลดความแตกต่างของอุณหภูมิระหว่างแหล่งความร้อนกับจุดระบายความร้อน ช่วยยืดอายุอุปกรณ์อิเล็กทรอนิกส์และแบตเตอรี่'
        : 'Minimizes temperature gradients across devices, protecting sensitive electronics, batteries, and precision systems from hotspots.',
    },
    {
      icon: ShieldCheck,
      title: isTh ? 'ปรับใช้ได้ตั้งแต่ไมโครชิปจนถึงโรงงานและอวกาศ' : 'Scalable from Microchips to Space & Industry',
      desc: isTh
        ? 'เลือกโครงสร้างและสารทำงานให้เหมาะกับขนาดและช่วงอุณหภูมิได้หลากหลาย ตั้งแต่อุปกรณ์พกพาจนถึงระบบพลังงานขนาดใหญ่'
        : 'Adaptable across form factors and operating temperature regimes—from ultrathin mobile electronics to industrial boilers and satellites.',
    },
  ];

  const applications = [
    {
      icon: Cpu,
      accent: 'from-sky-500 to-cyan-500',
      iconBg: 'bg-sky-100 text-sky-700',
      tags: ['HP', 'VC', 'LHP'],
      title: isTh ? 'ศูนย์ข้อมูล AI และอิเล็กทรอนิกส์' : 'Electronics & AI Data Centers',
      desc: isTh
        ? 'ระบายความร้อนชิปประมวลผล GPU/CPU, โน้ตบุ๊ก, สมาร์ตโฟน, เซิร์ฟเวอร์, โคมไฟ LED กำลังสูง และอุปกรณ์สื่อสาร 5G'
        : 'Cooling AI/GPU processors, laptops, smartphones, server blades, high-power LEDs, and 5G telecom hardware.',
    },
    {
      icon: BatteryCharging,
      accent: 'from-emerald-500 to-teal-500',
      iconBg: 'bg-emerald-100 text-emerald-700',
      tags: ['PHP', 'HP', 'VC'],
      title: isTh ? 'ยานยนต์ไฟฟ้า (EV) และระบบกำลัง' : 'EV Batteries & Power Systems',
      desc: isTh
        ? 'รักษาอุณหภูมิเซลล์แบตเตอรี่ให้สม่ำเสมอ เพิ่มความปลอดภัยและอายุใช้งาน พร้อมระบายความร้อนอินเวอร์เตอร์และโมดูลกำลัง'
        : 'Keeping EV battery cells thermally uniform for safety and longevity, while cooling inverters and power electronics.',
    },
    {
      icon: Rocket,
      accent: 'from-indigo-500 to-violet-500',
      iconBg: 'bg-indigo-100 text-indigo-700',
      tags: ['LHP', 'HP', 'PHP'],
      title: isTh ? 'อวกาศ ดาวเทียม และอากาศยาน' : 'Aerospace & Satellite Thermal Control',
      desc: isTh
        ? 'ส่งถ่ายความร้อนจากอุปกรณ์ดาวเทียมไปยังแผงรังสีในสภาวะไร้น้ำหนักได้อย่างเสถียรโดยไม่ต้องบำรุงรักษา'
        : 'Reliable, maintenance-free heat transport from spacecraft payloads to space radiators in microgravity.',
    },
    {
      icon: Factory,
      accent: 'from-orange-500 to-rose-500',
      iconBg: 'bg-orange-100 text-orange-700',
      tags: ['TS', 'LTS', 'HP'],
      title: isTh ? 'พลังงาน อุตสาหกรรม และระบบ HVAC' : 'Industrial Recovery, Energy & HVAC',
      desc: isTh
        ? 'นำความร้อนทิ้งจากเตาอุตสาหกรรมกลับมาใช้ใหม่ ลดพลังงานในระบบปรับอากาศ/ลดความชื้น และเพิ่มประสิทธิภาพพลังงานแสงอาทิตย์'
        : 'Recovering industrial waste heat, improving HVAC dehumidification efficiency, and harvesting solar thermal energy.',
    },
  ];

  const workingFluids = [
    {
      range: isTh ? 'ช่วงความเย็นยิ่งยวด (Cryogenic)' : 'Cryogenic Regime',
      accent: 'border-t-cyan-500',
      fluids: isTh ? 'ฮีเลียม, นีออน, ไนโตรเจนเหลว, มีเทน' : 'Helium, Neon, Liquid Nitrogen, Methane',
      use: isTh ? 'แม่เหล็กตัวนำยิ่งยวด, เซนเซอร์อินฟราเรด และดาราศาสตร์อวกาศ' : 'Superconducting magnets, infrared sensors, and space cryogenics',
    },
    {
      range: isTh ? 'ช่วงอุณหภูมิทั่วไป–ปานกลาง (Moderate)' : 'Moderate / Ambient Regime',
      accent: 'border-t-sky-600',
      fluids: isTh ? 'น้ำบริสุทธิ์, แอมโมเนีย, อะซิโตน, เอทานอล, เมทานอล' : 'Water, Ammonia, Acetone, Ethanol, Methanol',
      use: isTh ? 'อิเล็กทรอนิกส์, ระบบปรับอากาศ HVAC, แบตเตอรี่ EV และพลังงานแสงอาทิตย์' : 'Electronics cooling, HVAC heat recovery, EV batteries, and solar collectors',
    },
    {
      range: isTh ? 'ช่วงอุณหภูมิสูง (High Temperature)' : 'High-Temperature Regime',
      accent: 'border-t-orange-500',
      fluids: isTh ? 'สารอินทรีย์ทนความร้อน และโลหะเหลว (โซเดียม, โพแทสเซียม, ลิเทียม)' : 'Thermal organic fluids & liquid metals (Sodium, Potassium, Lithium)',
      use: isTh ? 'เตาหลอมอุตสาหกรรม, พลังงานความร้อนเข้มข้น และระบบพลังงานขั้นสูง' : 'Industrial furnaces, concentrated solar thermal, and high-temperature energy systems',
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
              ? 'ท่อความร้อนและเทคโนโลยีสองสถานะ'
              : 'Heat Pipe & Two-Phase Thermal Technologies'}
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {isTh
              ? 'ท่อความร้อน (Heat Pipes) และเทอร์โมไซฟอน (Thermosyphons) เป็นอุปกรณ์ถ่ายเทความร้อนประสิทธิภาพสูงที่อาศัยการเปลี่ยนสถานะของสารทำงาน (ระเหย–ควบแน่น) ภายในระบบปิดสุญญากาศ สามารถถ่ายเทความร้อนได้รวดเร็วและสม่ำเสมอโดยไม่ต้องใช้ปั๊มไฟฟ้า'
              : 'Heat pipes and thermosyphons are highly efficient passive heat transfer devices operating on a sealed two-phase evaporation–condensation cycle, providing rapid heat transport and uniform temperature distribution without mechanical pumps.'}
          </p>

          {/* Compact 3-Step Two-Phase Physics Strip */}
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl border border-orange-200/80 bg-white/90 p-3.5 shadow-xs">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                <Flame className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-orange-700">
                  {isTh ? '1. ส่วนทำระเหย (Evaporator Section)' : '1. Evaporator Section'}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {isTh ? 'สารทำงานดูดซับความร้อนแฝงของการกลายเป็นไอและเปลี่ยนสถานะเป็นไอ' : 'Working fluid absorbs latent heat of vaporization and vaporizes.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-indigo-200/80 bg-white/90 p-3.5 shadow-xs">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                <Zap className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-indigo-700">
                  {isTh ? '2. ส่วนกันความร้อน (Adiabatic Section)' : '2. Adiabatic Section'}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {isTh ? 'ช่วงลำเลียงไอจากส่วนทำระเหยไปยังส่วนควบแน่นด้วยความต่างความดันไอ' : 'Transports vapor to the condenser section with minimal temperature drop.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-sky-200/80 bg-white/90 p-3.5 shadow-xs">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700">
                <Snowflake className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] font-bold uppercase text-sky-700">
                  {isTh ? '3. ส่วนควบแน่น (Condenser Section)' : '3. Condenser Section'}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {isTh ? 'คายความร้อนออกและควบแน่นเป็นของเหลวไหลกลับด้วยแรงแคปิลลารี แรงโน้มถ่วง หรือแรงสั่น' : 'Releases latent heat and returns condensate via wick, gravity, or oscillation.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SINGLE UNIFIED INTERACTIVE OVERVIEW VIEWER */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <MultiHeatPipeShowcase />
      </section>

      {/* 3. QUALITATIVE COMPARISON OVERVIEW (Soft Sky Tint Band — Zero volatile numbers!) */}
      <section className="border-y border-sky-200/70 bg-gradient-to-b from-sky-50/85 to-indigo-50/40 py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-sky-800">
            <Table2 className="h-4 w-4" />
            {isTh ? 'ภาพรวมเปรียบเทียบทั้ง 6 รูปแบบ' : 'OVERVIEW COMPARISON'}
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
            {isTh ? 'ความแตกต่างและจุดเด่นของแต่ละประเภท' : 'Comparing Configurations & Key Strengths'}
          </h2>
          <p className="mt-1.5 text-xs text-slate-600 sm:text-sm">
            {isTh
              ? 'เปรียบเทียบกลไกหลัก การใช้วัสดุพรุน ความยืดหยุ่นในการติดตั้ง และจุดเด่นสำคัญเพื่อเลือกใช้ให้เหมาะกับงาน'
              : 'A clear overview of driving mechanisms, wick structures, orientation flexibility, and primary advantages.'}
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/90 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 font-mono-tech text-[11px] uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-4 py-3.5">{isTh ? 'เทคโนโลยี' : 'Technology'}</th>
                    <th className="px-4 py-3.5">{isTh ? 'กลไกขับเคลื่อน' : 'Driving Force'}</th>
                    <th className="px-4 py-3.5">{isTh ? 'โครงสร้างวัสดุพรุน (Wick)' : 'Wick Structure'}</th>
                    <th className="px-4 py-3.5">{isTh ? 'ต้านแรงโน้มถ่วง' : 'Anti-Gravity'}</th>
                    <th className="px-4 py-3.5">{isTh ? 'จุดเด่นและประโยชน์หลัก' : 'Primary Benefit'}</th>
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
                          <span className="whitespace-nowrap rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                            {isTh ? 'ใช้ตลอดแนว' : 'Full-length'}
                          </span>
                        ) : tech.wickRequired === 'partial' ? (
                          <span className="whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
                            {isTh ? 'เฉพาะส่วนระเหย' : 'Evaporator only'}
                          </span>
                        ) : (
                          <span className="whitespace-nowrap rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                            {isTh ? 'ไม่มีโครงสร้างวัสดุพรุน' : 'Wickless'}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {tech.antiGravity === 'yes' ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            {isTh ? 'ได้' : 'Yes'}
                          </span>
                        ) : tech.antiGravity === 'conditional' ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            {isTh ? 'ตามการออกแบบ' : 'Design-dependent'}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
                            <XCircle className="h-4 w-4 shrink-0" />
                            {isTh ? 'อาศัยแรงโน้มถ่วง' : 'Gravity-assisted'}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">
                        {isTh ? tech.benefitTh : tech.benefitEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KEY BENEFITS & REAL-WORLD APPLICATIONS */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {/* Why Heat Pipes? 3 Clear Value Propositions */}
        <div>
          <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-sky-700">
            {isTh ? 'ประโยชน์สำคัญของเทคโนโลยีท่อความร้อน' : 'WHY TWO-PHASE HEAT PIPES?'}
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
            {isTh ? 'จุดเด่นที่ทำให้ภาคอุตสาหกรรมและงานวิจัยเลือกใช้' : 'Core Advantages in Real-World Thermal Management'}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {coreBenefits.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display text-base font-bold text-slate-900">{b.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Industry Application Cards */}
        <div>
          <div className="font-mono-tech text-xs font-bold uppercase tracking-wider text-orange-600">
            {isTh ? 'การนำไปประยุกต์ใช้งานจริง' : 'REAL-WORLD APPLICATIONS'}
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
            {isTh ? 'ท่อความร้อนถูกนำไปใช้งานจริงในด้านใดบ้าง?' : 'Where Heat Pipe Technologies Make an Impact'}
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

        {/* Qualitative Working Fluids Overview (Zero volatile Kelvin numbers!) */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-wider text-indigo-700">
            <Atom className="h-4 w-4" />
            {isTh ? 'ภาพรวมสารทำงานตามช่วงอุณหภูมิ (Working Fluids)' : 'WORKING FLUIDS OVERVIEW'}
          </div>
          <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
            {isTh
              ? 'การเลือกสารทำงานขึ้นอยู่กับช่วงอุณหภูมิของงานและความเข้ากันได้กับวัสดุผนังท่อ เพื่อให้เกิดการเปลี่ยนสถานะที่มีประสิทธิภาพและใช้งานได้ยาวนาน'
              : 'Working fluids are selected according to the target operating temperature range and compatibility with the container material to ensure efficient, long-term phase-change operation.'}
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
