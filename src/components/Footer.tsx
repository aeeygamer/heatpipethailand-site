'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BRAND_MEDIA } from '@/data/media';
import { CONTACT } from '@/data/shared';

export function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer className="relative border-t border-slate-200 bg-white/90 text-slate-600 backdrop-blur-md">
      <div className="h-[3px] w-full thermal-bar" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_MEDIA.logo}
                alt="HPA Thailand Official Logo"
                width={52}
                height={52}
                className="h-13 w-13 shrink-0 rounded-full object-contain ring-1 ring-slate-200"
              />
              <div>
                <div className="font-display text-base font-bold text-slate-900">{t.brand.short}</div>
                <div className="text-xs text-slate-500">{t.brand.thaiSubtitle}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">{t.footer.aboutText}</p>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
              {t.footer.colExplore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-sky-700">{t.nav.home}</Link></li>
              <li><Link href="/about-us/" className="hover:text-sky-700">{t.nav.about}</Link></li>
              <li><Link href="/technologies/" className="hover:text-sky-700">{t.nav.technologies}</Link></li>
              <li><Link href="/activities/" className="hover:text-sky-700">{t.nav.activities}</Link></li>
              <li><Link href="/membership/" className="hover:text-sky-700">{t.nav.membership}</Link></li>
              <li><Link href="/sakura-program/" className="hover:text-sky-700">{t.footer.sakuraLink}</Link></li>
              <li><Link href="/contact-us/" className="hover:text-sky-700">{t.nav.contact}</Link></li>
              <li><Link href="/sitemap/" className="hover:text-sky-700">{t.footer.sitemapLink}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
              {t.footer.colStiswb}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="https://stiswb.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-slate-900 hover:text-sky-700">
                  STISWB 2027 (stiswb.org) <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href="https://hs.stiswb.org" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-slate-900 hover:text-sky-700">
                  HS-STISWB 2027 (hs.stiswb.org) <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li><Link href="/stiswb-conference/" className="hover:text-sky-700">{t.nav.stiswbSub.overview.label}</Link></li>
              <li><Link href="/stiswb-conference/proceedings/" className="hover:text-sky-700">{t.nav.stiswbSub.proceedings.label}</Link></li>
              <li><Link href="/stiswb-conference/statistics/" className="hover:text-sky-700">{t.nav.stiswbSub.statistics.label}</Link></li>
              <li><Link href="/stiswb-conference/awards-for-hs-stiswb/" className="hover:text-sky-700">{t.nav.stiswbSub.awards.label}</Link></li>
              <li><Link href="/archive/stiswb-2025/registration/" className="text-slate-500 hover:text-sky-700">{t.footer.archive2025Link}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
              {t.footer.colContact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <span>{t.brand.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-orange-600" />
                <a href={`mailto:${CONTACT.email}`} className="font-medium text-slate-900 hover:text-sky-700">{CONTACT.email}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-600" />
                <a href={CONTACT.conferencePhoneHref} className="font-medium text-slate-900 hover:text-sky-700">
                  {CONTACT.conferencePhoneDisplay} ({lang === 'th' ? CONTACT.conferenceContactPersonTh : CONTACT.conferenceContactPerson})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <span>© 2024–2027 {t.brand.name}</span>
          <span className="font-mono-tech">heatpipethailand.org</span>
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-40 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-800 shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-700"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
