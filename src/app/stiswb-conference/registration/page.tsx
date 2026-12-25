'use client';

import React from 'react';
import { AlertCircle, Archive, Building2, ExternalLink, Info, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { StiswbSubnav } from '@/components/StiswbSubnav';
import { CONTACT, EXTERNAL_LINKS, FLAGSHIP_2027 } from '@/data/shared';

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
                  ? 'แพ็กเกจปี 2027 (Package A: 20,000 บาท / Package B: 30,000 บาท) ประกาศไว้บนเว็บไซต์แยกของทั้งสองงานแล้ว'
                  : '2027 packages (Package A: 20,000 THB / Package B: 30,000 THB) are published on the dedicated 2027 portals.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={FLAGSHIP_2027.stiswb.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-sky-700"
              >
                stiswb.org <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={FLAGSHIP_2027.hsStiswb.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-sky-600 px-4 text-xs font-semibold text-white hover:bg-sky-700"
              >
                hs.stiswb.org <ExternalLink className="h-3.5 w-3.5" />
              </a>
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
              <div className="font-mono-tech text-xs font-semibold uppercase text-sky-700">{pkg.code} · 2026</div>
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

        {/* Bank Transfer & EasyChair / Google Form (Fixed HS-STISWB link!) */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-6">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase text-sky-700">
              <Building2 className="h-4 w-4" />
              {reg.bankTitle}
            </div>
            <dl className="mt-4 divide-y divide-slate-200/80 text-sm">
              {[
                ['Bank Name', 'Krungthai Bank (KTB)'],
                ['Branch', 'Central Nakhon Pathom'],
                ['Account Name', 'STISWB Academic Conference'],
                ['Account Number', '753-0-57502-3'],
                ['SWIFT Code', 'KRTHTHBK'],
                ['Account Type', 'Savings Account'],
                ['Registration Deadline (2026)', '1 May 2026'],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-wrap justify-between gap-2 py-2.5">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="font-mono-tech font-semibold text-slate-900">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{reg.nonRefundable}</span>
            </div>
          </div>

          <div className="glass-card flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase text-orange-600">
                {lang === 'th' ? 'ขั้นตอนการส่งหลักฐานและลิงก์ระบบ (2026)' : 'How to Register & Verify Payment (2026)'}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {lang === 'th'
                  ? 'หลังโอนเงินแล้ว กรุณาเตรียมหลักฐานการโอนเงินและสำเนาหนังสือเดินทาง (ไฟล์หรือภาพถ่ายชัดเจน) เพื่ออัปโหลดในแบบฟอร์ม Google Form ด้านล่าง'
                  : 'After bank transfer, prepare proof of payment and a clear copy of your passport to upload via the registration Google Form.'}
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={EXTERNAL_LINKS.stiswb2026RegForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] items-center justify-between rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  <span>{lang === 'th' ? 'แบบฟอร์มลงทะเบียน STISWB 2026 (Google Form)' : 'STISWB 2026 Registration Form (Google Form)'}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href={EXTERNAL_LINKS.stiswb2026EasyChair}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 hover:border-sky-400"
                >
                  <span>EasyChair — STISWB 2026</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </a>
                <a
                  href={EXTERNAL_LINKS.hs2026EasyChair}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 hover:border-sky-400"
                >
                  <span>EasyChair — HS-STISWB 2026</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </a>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-sky-50 px-3.5 py-2.5 text-xs text-sky-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <span>{reg.signInNote}</span>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-600">
              Email: <a href={`mailto:${CONTACT.email}`} className="font-semibold text-sky-700">{CONTACT.email}</a> · Tel:{' '}
              <a href={CONTACT.conferencePhoneHref} className="font-semibold text-sky-700">
                {CONTACT.conferencePhoneDisplay}
              </a>{' '}
              ({lang === 'th' ? CONTACT.conferenceContactPersonTh : CONTACT.conferenceContactPerson})
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
