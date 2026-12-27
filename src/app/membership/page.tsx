'use client';

import React from 'react';
import { ArrowRight, Mail, MessageCircle, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CONTACT } from '@/data/shared';

export default function MembershipPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Users className="h-3.5 w-3.5" />
            {t.membership.kicker}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.membership.title}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Clean Futuristic Lab "Coming Soon" Card */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700">
              {t.membership.badge}
            </span>

            <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {t.membership.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.membership.body}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT.email}?subject=HPA%20Membership%20Inquiry`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-sky-700"
              >
                <Mail className="h-4 w-4" />
                {t.membership.ctaEmail}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-sky-500 hover:text-sky-700"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                {t.membership.ctaWhatsapp} ({CONTACT.whatsappDisplay})
              </a>
            </div>

            <dl className="mt-8 grid gap-x-8 gap-y-3 border-t border-slate-200 pt-6 text-sm sm:grid-cols-3">
              {[
                [lang === 'th' ? 'ค่าสมาชิก' : 'Membership fee', lang === 'th' ? 'รอประกาศ' : 'To be announced'],
                [lang === 'th' ? 'สิทธิประโยชน์' : 'Member benefits', lang === 'th' ? 'รอประกาศ' : 'To be announced'],
                [lang === 'th' ? 'ใบสมัคร' : 'Application form', lang === 'th' ? 'รอประกาศ' : 'To be announced'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="mt-0.5 font-semibold text-slate-800">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Official Membership Categories */}
        <div className="mt-14">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <ShieldCheck className="h-4 w-4" />
            {t.membership.tiersTitle}
          </div>
          <p className="mt-1.5 text-sm text-slate-600">
            {lang === 'th'
              ? 'ประเภทสมาชิกของสมาคมท่อความร้อนและระบบความร้อน (HPA) ประเทศไทย ตามข้อบังคับสมาคม'
              : 'Official membership classifications of the Heat Pipe and Heat System Association (HPA), Thailand.'}
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {t.membership.tiers.map((tier) => (
              <div
                key={tier.code}
                className="glass-card rounded-2xl p-6"
              >
                <h3 className="font-display text-lg font-bold text-slate-900">{tier.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
