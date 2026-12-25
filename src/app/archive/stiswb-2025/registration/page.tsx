'use client';

import React from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Archive,
  ArrowRight,
  BedDouble,
  Bus,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { EXTERNAL_LINKS, FLAGSHIP_2027 } from '@/data/shared';

export default function ArchiveStiswb2025RegistrationPage() {
  const { lang } = useLanguage();
  const isTh = lang === 'th';

  const inclusions = isTh
    ? [
        'สิทธิ์เข้าร่วมการประชุมวิชาการทุกห้องบรรยาย',
        'เอกสารประกอบการประชุมและของที่ระลึก',
        'อาหารกลางวันและอาหารว่างตลอดงานประชุม',
        'งานเลี้ยงต้อนรับ (Welcome Reception) และกิจกรรมสันทนาการ',
        'ที่พักโรงแรมในไต้หวัน 4 คืน (เช็คอิน 20 กรกฎาคม 2025 – เช็คเอาท์ 24 กรกฎาคม 2025)',
        'รถรับ–ส่งสนามบิน–โรงแรม ไป–กลับ (วันที่ 20 และ 24 กรกฎาคม 2025)',
        'ทัศนศึกษาสถานที่ท่องเที่ยวและเยี่ยมชม Tamkang University',
      ]
    : [
        'Access to all conference sessions',
        'Conference materials and souvenirs',
        'Lunches and refreshments throughout the conference',
        'Welcome reception and recreational activities',
        'Hotel accommodation in Taiwan for 4 nights (Check-in: 20 July 2025, Check-out: 24 July 2025)',
        'Round-trip airport–hotel transfers (on 20 and 24 July 2025)',
        'Excursion to tourist attractions and Tamkang University',
      ];

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-amber-800">
            <Archive className="h-3.5 w-3.5" />
            {isTh ? 'คลังข้อมูลย้อนหลัง · STISWB 2025 (ไต้หวัน)' : 'HISTORICAL ARCHIVE · STISWB 2025 (TAIWAN)'}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isTh
              ? 'การลงทะเบียน STISWB 2025 (ครั้งที่ 17 — เถาหยวน และไทเป ไต้หวัน)'
              : 'STISWB 2025 Registration (17th Edition — Taoyuan & Taipei, Taiwan)'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            {isTh
              ? 'หน้านี้จัดเก็บข้อมูลการลงทะเบียนจากงานประชุม The 17th International Conference on Science, Technology and Innovation for Sustainable Well-Being (20–23 กรกฎาคม 2025) เพื่อการอ้างอิงเท่านั้น'
              : 'Preserved archive of registration details for the 17th International Conference on Science, Technology and Innovation for Sustainable Well-Being (20–23 July 2025, Taoyuan & Taipei, Taiwan).'}
          </p>

          {/* Redirect Banner to 2027 */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/80 p-4">
            <div className="text-sm text-slate-800">
              <strong className="text-sky-800">
                {isTh ? 'กำลังมองหางานประชุมล่าสุดใช่หรือไม่?' : 'Looking for the upcoming 2027 conference?'}
              </strong>{' '}
              {isTh
                ? 'ดูรายละเอียดและลงทะเบียน STISWB 2027 (คุมาโมโตะ ญี่ปุ่น) ได้ที่เว็บไซต์หลัก'
                : 'Visit the live STISWB 2027 (Kumamoto, Japan) portal for current registration packages.'}
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={FLAGSHIP_2027.stiswb.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-sky-700 px-4 text-xs font-semibold text-white hover:bg-sky-800"
              >
                stiswb.org
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/archive/stiswb-2025/conference-program/"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:border-sky-500"
              >
                {isTh ? 'ดูกำหนดการ STISWB 2025' : 'View 2025 Program'}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Venue & Deadline */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="glass-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
              <Calendar className="h-4 w-4" />
              {isTh ? 'วันที่จัดงาน' : 'Conference Dates'}
            </div>
            <div className="mt-2 font-display text-base font-bold text-slate-900">20–23 July 2025</div>
            <div className="mt-1 text-xs text-slate-500">
              {isTh ? 'ธีม: Innovation, Energy, and Sustainable Society' : 'Theme: Innovation, Energy, and Sustainable Society'}
            </div>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <MapPin className="h-4 w-4" />
              {isTh ? 'สถานที่จัดงานและที่พัก' : 'Conference Venues'}
            </div>
            <div className="mt-2 text-sm font-semibold text-slate-900">Tao Garden Hotel, Taoyuan (20–22 July 2025)</div>
            <div className="mt-1 text-sm font-semibold text-slate-900">Midtown Richardson Hotel, Taipei (23 July 2025)</div>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              <AlertCircle className="h-4 w-4" />
              {isTh ? 'กำหนดปิดรับลงทะเบียน (เดิม)' : 'Registration Deadline (Archived)'}
            </div>
            <div className="mt-2 font-display text-base font-bold text-slate-900">10 July 2025</div>
            <div className="mt-1 text-xs text-slate-500">
              {isTh ? 'สิ้นสุดการรับลงทะเบียนแล้ว' : 'Event concluded'}
            </div>
          </div>
        </div>

        {/* Fee & Single Room */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="glass-card rounded-2xl border-t-4 border-t-sky-600 p-6 sm:p-7 lg:col-span-7">
            <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
              {isTh ? 'ค่าลงทะเบียนผู้เข้าร่วมงาน (2025)' : 'FULL PARTICIPANT FEE (2025 ARCHIVE)'}
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-slate-900">THB 17,500</span>
              <span className="text-sm text-slate-600">
                {isTh ? 'ต่อท่าน (Full Participant)' : 'per person (Full Participant)'}
              </span>
            </div>

            <ul className="mt-5 space-y-2.5">
              {inclusions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-900">
              <strong className="block font-semibold">
                {isTh ? 'หมายเหตุสำคัญ' : 'Important Notes'}
              </strong>
              <ul className="mt-1.5 list-disc space-y-1 pl-4">
                <li>
                  {isTh
                    ? 'ค่าลงทะเบียนไม่รวมตั๋วเครื่องบินไป–กลับระหว่างประเทศไทยและไต้หวัน'
                    : 'The registration fee does not include round-trip airfare between Thailand and Taiwan.'}
                </li>
                <li>
                  {isTh
                    ? 'การลงทะเบียนจะสมบูรณ์เมื่อชำระเงินและกรอกแบบฟอร์มออนไลน์ครบถ้วน'
                    : 'Registration is confirmed only upon receipt of payment and completion of the online form.'}
                </li>
                <li>
                  {isTh
                    ? 'ค่าลงทะเบียนไม่สามารถขอคืนเงินได้ ยกเว้นกรณีผู้จัดงานประกาศยกเลิกอย่างเป็นทางการ'
                    : 'The registration fee is non-refundable, except in case of official cancellation by the organizers.'}
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="glass-card rounded-2xl p-6">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-indigo-700">
                <BedDouble className="h-4 w-4" />
                {isTh ? 'กรณีขอพักห้องเดี่ยว (Single Room)' : 'Single Room Request'}
              </div>
              <div className="mt-2 font-display text-2xl font-bold text-slate-900">+ THB 5,200</div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {isTh
                  ? 'สำหรับผู้เข้าร่วมประชุมหรือผู้ติดตามที่ประสงค์พักห้องเดี่ยว (Single Occupancy) จะมีค่าใช้จ่ายเพิ่มเติมท่านละ 5,200 บาท โดยระบุความประสงค์ในขั้นตอนการลงทะเบียน'
                  : 'For Full Participants or Accompanying Persons preferring single occupancy instead of a shared room, an additional fee of THB 5,200 applies.'}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
                <FileText className="h-4 w-4" />
                {isTh ? 'แบบฟอร์มลงทะเบียน (2025 Archive)' : 'Archived Registration Form'}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {isTh
                  ? 'แบบฟอร์ม Google Form เดิมที่ใช้แนบหลักฐานการโอนเงินและสำเนาหนังสือเดินทาง (ต้องลงชื่อเข้าใช้ Google Account เพื่ออัปโหลดไฟล์)'
                  : 'Original STISWB 2025 Google Form used for payment proof and passport copy upload (Google Sign-In required for file uploads).'}
              </p>
              <a
                href={EXTERNAL_LINKS.stiswb2025RegForm}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700"
              >
                forms.gle/Ybs9GLg7LHbmqnhy9
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Airport Shuttle Schedule */}
        <div className="mt-8 glass-card rounded-2xl p-6 sm:p-7">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Bus className="h-4 w-4" />
            {isTh ? 'ตารางรถรับ–ส่งสนามบิน (2025 Archive)' : 'Airport Shuttle Schedule (2025 Archive)'}
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4 font-semibold">{isTh ? 'วันที่' : 'Date'}</th>
                  <th className="py-3 pr-4 font-semibold">{isTh ? 'ประเภทบริการ' : 'Transfer Type'}</th>
                  <th className="py-3 font-semibold">{isTh ? 'รอบเวลา (เวลาท้องถิ่น)' : 'Available Times (Local Time)'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-3 pr-4 font-mono-tech font-semibold text-slate-900">20 July 2025</td>
                  <td className="py-3 pr-4">Arrival Shuttle</td>
                  <td className="py-3 font-mono-tech">09:00 / 13:00 / 17:00</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-mono-tech font-semibold text-slate-900">24 July 2025</td>
                  <td className="py-3 pr-4">Departure Shuttle</td>
                  <td className="py-3 font-mono-tech">09:00 / 13:00</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {isTh
              ? 'หมายเหตุ: บริการรถรับ–ส่งรวมอยู่ในค่าลงทะเบียนแล้ว (ปรับแก้คำสะกดเดือนจากต้นฉบับเดิมให้ตรงกับกำหนดจัดงาน 20–24 กรกฎาคม 2025)'
              : 'Shuttle service was included in the registration fee. (Month typo from legacy source normalized to match the 20–24 July 2025 conference dates.)'}
          </p>
        </div>
      </section>
    </div>
  );
}
