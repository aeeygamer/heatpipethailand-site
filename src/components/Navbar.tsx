'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  ExternalLink,
  BookOpen,
  BarChart3,
  Award,
  GraduationCap,
  CreditCard,
  Globe,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BRAND_MEDIA } from '@/data/media';

interface NavbarProps {
  onOpenSearch: () => void;
}

export function Navbar({ onOpenSearch }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname() || '/';
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileStiswbOpen, setMobileStiswbOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const stiswbItems = [
    { href: '/stiswb-conference/', icon: Globe, ...t.nav.stiswbSub.overview },
    { href: '/stiswb-conference/high-school-stiswb/', icon: GraduationCap, ...t.nav.stiswbSub.highSchool },
    { href: '/stiswb-conference/proceedings/', icon: BookOpen, ...t.nav.stiswbSub.proceedings },
    { href: '/stiswb-conference/statistics/', icon: BarChart3, ...t.nav.stiswbSub.statistics },
    { href: '/stiswb-conference/awards-for-hs-stiswb/', icon: Award, ...t.nav.stiswbSub.awards },
    { href: '/stiswb-conference/registration/', icon: CreditCard, ...t.nav.stiswbSub.registration },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname === '';
    if (href === '/activities/') {
      return (
        pathname.startsWith('/activities') ||
        pathname.startsWith('/assca2026') ||
        pathname.startsWith('/stem-city-boardgame')
      );
    }
    return pathname.startsWith(href.replace(/\/$/, ''));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="h-[3px] w-full thermal-bar" aria-hidden="true" />
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <img
            src={BRAND_MEDIA.logo}
            alt="Heat Pipe and Heat System Association (HPA) Logo"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full object-contain ring-1 ring-slate-200/90 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="min-w-0">
            <div className="whitespace-nowrap font-display text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              {t.brand.short}
            </div>
            <div className="hidden max-w-[200px] truncate text-[11px] font-medium text-slate-500 2xl:block">
              {t.brand.name}
            </div>
          </div>
        </Link>

        {/* Desktop Nav — xl+ (1280px+) so iPad 1024px uses clean drawer without overlap */}
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main Navigation">
          <Link
            href="/"
            className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
              isActive('/') ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            href="/about-us/"
            className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
              isActive('/about-us/') ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {t.nav.about}
          </Link>
          <Link
            href="/technologies/"
            className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
              isActive('/technologies/') ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {t.nav.technologies}
          </Link>
          <Link
            href="/activities/"
            className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
              isActive('/activities/') ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {t.nav.activities}
          </Link>

          {/* STISWB Mega Dropdown (Supporting Conference Series) */}
          <div className="relative" ref={megaRef}>
            <button
              type="button"
              onClick={() => setMegaOpen((v) => !v)}
              aria-expanded={megaOpen}
              className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
                isActive('/stiswb-conference/')
                  ? 'bg-sky-50 text-sky-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {t.nav.stiswb}
              <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-1/2 top-full mt-3 w-[640px] -translate-x-1/2 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xl shadow-slate-900/10 backdrop-blur-xl"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-gradient-to-r from-sky-50 via-indigo-50 to-orange-50 px-3.5 py-2.5">
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                      {lang === 'th' ? 'เว็บไซต์งานปี 2027 (คุมาโมโตะ)' : '2027 conference websites · Kumamoto'}
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href="https://stiswb.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-700"
                      >
                        stiswb.org <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href="https://hs.stiswb.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-700"
                      >
                        hs.stiswb.org <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {stiswbItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sky-700">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-900">{item.label}</div>
                            <div className="mt-0.5 text-xs leading-snug text-slate-500">{item.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/membership/"
            className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
              isActive('/membership/') ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {t.nav.membership}
          </Link>
          <Link
            href="/contact-us/"
            className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
              isActive('/contact-us/') ? 'bg-sky-50 text-sky-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {t.nav.contact}
          </Link>
        </nav>

        {/* Actions: Quick Search + EN/TH Switcher + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t.nav.searchShortcut}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-3 text-xs font-medium text-slate-600 transition-colors hover:border-sky-300 hover:bg-white hover:text-slate-900"
          >
            <Search className="h-4 w-4 text-slate-500" />
            <span className="hidden 2xl:inline">{t.nav.searchShortcut}</span>
            <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono-tech text-[10px] text-slate-500 xl:inline">
              Ctrl K
            </kbd>
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex h-11 items-center rounded-xl border border-slate-200 bg-slate-100/90 p-1"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`h-9 cursor-pointer rounded-lg px-2.5 font-mono-tech text-xs font-semibold transition-all ${
                lang === 'en' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('th')}
              aria-pressed={lang === 'th'}
              className={`h-9 cursor-pointer rounded-lg px-2.5 font-mono-tech text-xs font-semibold transition-all ${
                lang === 'th' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              TH
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl xl:hidden"
          >
            <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4" aria-label="Mobile Navigation">
              <Link
                href="/"
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                {t.nav.home}
              </Link>
              <Link
                href="/about-us/"
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                {t.nav.about}
              </Link>
              <Link
                href="/technologies/"
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                {t.nav.technologies}
              </Link>
              <Link
                href="/activities/"
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                {t.nav.activities}
              </Link>

              {/* Accordion for STISWB */}
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => setMobileStiswbOpen((v) => !v)}
                  className="flex min-h-[46px] w-full items-center justify-between px-3.5 text-base font-semibold text-slate-900"
                >
                  <span>{t.nav.stiswb}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform ${mobileStiswbOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {mobileStiswbOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-slate-200/70 px-2 py-2"
                    >
                      {stiswbItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex min-h-[44px] items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-white hover:text-sky-700"
                        >
                          <item.icon className="h-4 w-4 shrink-0 text-sky-600" />
                          <span>{item.label}</span>
                        </Link>
                      ))}
                      <div className="mt-2 flex gap-2 px-2 pb-1">
                        <a
                          href="https://stiswb.org"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-lg bg-slate-900 px-3 text-xs font-semibold text-white"
                        >
                          stiswb.org <ExternalLink className="h-3 w-3" />
                        </a>
                        <a
                          href="https://hs.stiswb.org"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-lg bg-sky-600 px-3 text-xs font-semibold text-white"
                        >
                          hs.stiswb.org <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/membership/"
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                {t.nav.membership}
              </Link>
              <Link
                href="/contact-us/"
                className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-slate-800 hover:bg-slate-50"
              >
                {t.nav.contact}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
