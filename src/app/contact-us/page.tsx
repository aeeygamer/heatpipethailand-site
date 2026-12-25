'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Mail, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CONTACT } from '@/data/shared';

export default function ContactUsPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            {t.contact.kicker}
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.contact.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{t.contact.lead}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <div className="space-y-4 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl border-l-4 border-l-sky-600 p-6"
            >
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                <MapPin className="h-4 w-4" />
                {t.contact.addressLabel}
              </div>
              <div className="mt-2 font-display text-base font-bold text-slate-900">{t.brand.name}</div>
              <div className="mt-1 text-xs font-medium text-slate-500">{t.brand.thaiSubtitle}</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{t.brand.address}</p>
              <div className="mt-3 font-mono-tech text-xs text-slate-400">GPS: {CONTACT.coordinates}</div>
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
              href={`mailto:${CONTACT.email}`}
              className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t.contact.emailLabel}
                </div>
                <div className="mt-1 break-all font-display text-base font-bold text-slate-900">
                  {CONTACT.email}
                </div>
                <div className="mt-1 text-xs text-sky-700">
                  {lang === 'th' ? 'คลิกเพื่อส่งอีเมลถึงสมาคม' : 'Click to compose email'}
                </div>
              </div>
            </motion.a>

            <motion.a
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-start gap-4 rounded-2xl p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t.contact.whatsappLabel}
                </div>
                <div className="mt-1 font-display text-base font-bold text-slate-900">
                  {CONTACT.whatsappDisplay}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-xs text-emerald-700">
                  {lang === 'th' ? 'เปิดแชท WhatsApp' : 'Open WhatsApp Chat'}
                  <ExternalLink className="h-3 w-3" />
                </div>
              </div>
            </motion.a>
          </div>

          {/* Embedded Google Maps */}
          <div className="lg:col-span-7">
            <div className="glass-card overflow-hidden rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 px-5 py-4">
                <div className="inline-flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                  <Navigation className="h-4 w-4 text-orange-600" />
                  {t.contact.mapTitle}
                </div>
                <a
                  href={CONTACT.mapsOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500 hover:text-sky-700"
                >
                  {t.contact.openMaps}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="relative h-[360px] w-full bg-slate-100 sm:h-[420px]">
                <iframe
                  title="Heat Pipe and Heat System Association (HPA), Thailand — Chiang Mai Location"
                  src={CONTACT.mapsEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
