'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

export function StiswbSubnav() {
  const { t } = useLanguage();
  const pathname = usePathname() || '';

  const tabs = [
    { href: '/stiswb-conference/', label: t.nav.stiswbSub.overview.label },
    { href: '/stiswb-conference/high-school-stiswb/', label: t.nav.stiswbSub.highSchool.label },
    { href: '/stiswb-conference/proceedings/', label: t.nav.stiswbSub.proceedings.label },
    { href: '/stiswb-conference/statistics/', label: t.nav.stiswbSub.statistics.label },
    { href: '/stiswb-conference/awards-for-hs-stiswb/', label: t.nav.stiswbSub.awards.label },
    { href: '/stiswb-conference/registration/', label: t.nav.stiswbSub.registration.label },
  ];

  const norm = (p: string) => p.replace(/\/+$/, '') || '/';

  return (
    <div className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap gap-1.5 px-4 py-3 sm:px-6 lg:px-8">
        {tabs.map((tab) => {
          const active = norm(pathname) === norm(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                active ? 'text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="stiswb-subnav-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-slate-900"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
