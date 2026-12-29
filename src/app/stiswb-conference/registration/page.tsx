'use client';

import React from 'react';
import { AlertCircle, Archive, ExternalLink, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StiswbSubnav } from '@/components/StiswbSubnav';
import { CONTACT, FLAGSHIP_2027 } from '@/data/shared';

export default function StiswbRegistrationPage() {
  const { lang, t } = useLanguage();
  const reg = t.stiswb.registration;

  return (
    <div>
      <section className="border-b border-slate-200/80 bg-white/85 py-12 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase text-white">
            <Archive className="h-3.5 w-3.5" />
            {t.stiswb.archiveBadge}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {reg.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{reg.lead}</p>
        </div>
      </section>

      <StiswbSubnav />

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {/* 2027 Redirect Banner */}
        <section className="glass-card rounded-2xl border-l-4 border-l-sky-600 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold uppercase text-sky-700">
                <Sparkles className="h-3.5 w-3.5" />
                {lang === 'th' ? 'สำหรับการลงทะเบียนปี 2027 (คุมาโมโตะ)' : 'Looking for 2027 Kumamoto Registration?'}
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {lang === 'th'
                  ? 'ค่าลงทะเบียน STISWB 2027 และ HS-STISWB 2027 คือ 21,000 บาทต่อคน (ไม่รวมตั๋วเครื่องบินและที่พัก) สำหรับผู้ติดตาม กรุณาติดต่อผู้จัดงาน ข้อมูลบัญชีสำหรับโอนเงินอยู่ในส่วนลงทะเบียนของ stiswb.org และ hs.stiswb.org ชำระเงินแล้วอัปโหลดหลักฐานการชำระเงินในระบบ EasyChair ภายใน 30 เมษายน 2027 ตามคู่มือการส่งบทความของแต่ละงาน'
                  : 'The registration fee for STISWB 2027 and HS-STISWB 2027 is 21,000 THB per person (excludes airfare and hotel; for accompanying persons, please contact us). Bank transfer details are in the Registration section of stiswb.org and hs.stiswb.org. After paying, upload proof of payment on EasyChair by 30 April 2027, as set out in each conference’s submission guide.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`${FLAGSHIP_2027.stiswb.url}#registration`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-sky-700"
              >
                stiswb.org <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={`${FLAGSHIP_2027.hsStiswb.url}#registration`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-sky-600 px-4 text-xs font-semibold text-white hover:bg-sky-700"
              >
                hs.stiswb.org <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 2026 registration closed (bank details removed to prevent mistaken 2027 payments) */}
        <section className="glass-card rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {lang === 'th' ? 'ปิดรับลงทะเบียนปี 2026 แล้ว' : '2026 registration is closed'}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {lang === 'th'
                  ? 'ปิดรับลงทะเบียนงานปี 2026 ตั้งแต่ 1 พฤษภาคม 2026 สำหรับงานปี 2027 กรุณาติดตามที่ stiswb.org หรือ hs.stiswb.org'
                  : 'Registration for 2026 closed on 1 May 2026. For 2027, please follow stiswb.org or hs.stiswb.org.'}
              </p>
              <div className="mt-4 border-t border-slate-200 pt-4 text-xs text-slate-600">
                Email: <a href={`mailto:${CONTACT.email}`} className="font-semibold text-sky-700">{CONTACT.email}</a> · Tel:{' '}
                <a href={CONTACT.conferencePhoneHref} className="font-semibold text-sky-700">
                  {CONTACT.conferencePhoneDisplay}
                </a>{' '}
                ({lang === 'th' ? CONTACT.conferenceContactPersonTh : CONTACT.conferenceContactPerson})
              </div>
            </div>
          </div>
        </section>
        {/* Side-by-Side 2026 Package Comparison */}
        <section className="grid gap-5 md:grid-cols-2">
          {t.stiswb.packages.map((pkg, i) => (
            <div
              key={pkg.code}
              className={`glass-card rounded-2xl p-6 ${i === 1 ? 'border-t-4 border-t-sky-600' : 'border-t-4 border-t-slate-900'}`}
            >
              <div className="font-mono-tech text-xs font-semibold uppercase text-sky-700">{pkg.code} · 2026 ({lang === 'th' ? 'ปิดรับแล้ว' : 'closed'})</div>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900">{pkg.title}</h2>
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
        </section>

      </div>
    </div>
  );
}
