'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { EXECUTIVE_BOARD, HONORARY_MEMBERS, PROCEEDINGS_ARCHIVE, STISWB_TOPICS } from '@/data/shared';

interface QuickSearchProps {
  open: boolean;
  onClose: () => void;
}

interface SearchEntry {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  keywords: string;
}

export function QuickSearch({ open, onClose }: QuickSearchProps) {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const entries: SearchEntry[] = useMemo(() => {
    const pageGroup = lang === 'th' ? 'หน้าเว็บไซต์' : 'Pages';
    const liveGroup = lang === 'th' ? 'เว็บไซต์ 2027' : '2027 Live Portals';
    const topicGroup = lang === 'th' ? 'หัวข้อวิจัย STISWB' : 'STISWB Topics';
    const procGroup = lang === 'th' ? 'คลัง Proceedings' : 'Proceedings Archive';
    const boardGroup = lang === 'th' ? 'คณะกรรมการสมาคม' : 'Executive Committee';

    const list: SearchEntry[] = [
      { id: 'p-home', group: pageGroup, title: t.nav.home, subtitle: '/', href: '/', keywords: 'home hpa thermal heat pipe' },
      { id: 'p-about', group: pageGroup, title: t.nav.about, subtitle: '/about-us', href: '/about-us/', keywords: 'about committee executive board honorary' },
      { id: 'p-tech', group: pageGroup, title: t.nav.technologies, subtitle: '/technologies', href: '/technologies/', keywords: 'heat pipe thermosyphon lhp lts php clphp vapor chamber technology ท่อความร้อน เทคโนโลยี' },
      { id: 'p-activities', group: pageGroup, title: t.nav.activities, subtitle: '/activities', href: '/activities/', keywords: 'activities projects past works assca stem city ihpc sakura ผลงาน กิจกรรม' },
      { id: 'p-stiswb', group: pageGroup, title: t.nav.stiswbSub.overview.label, subtitle: '/stiswb-conference', href: '/stiswb-conference/', keywords: 'stiswb 2026 2027 conference topics dates venue iej' },
      { id: 'p-arch26', group: pageGroup, title: lang === 'th' ? 'คลังงานประชุม STISWB 2026 (สึคุบะ)' : 'STISWB 2026 Archive (Tsukuba)', subtitle: '/archive/stiswb-2026', href: '/archive/stiswb-2026/', keywords: 'stiswb 2026 archive tsukuba epochal schedule committees' },
      { id: 'p-hs', group: pageGroup, title: t.nav.stiswbSub.highSchool.label, subtitle: '/stiswb-conference/high-school-stiswb', href: '/stiswb-conference/high-school-stiswb/', keywords: 'high school hs-stiswb youth student' },
      { id: 'p-proc', group: pageGroup, title: t.nav.stiswbSub.proceedings.label, subtitle: '/stiswb-conference/proceedings', href: '/stiswb-conference/proceedings/', keywords: 'proceedings pdf archive download papers' },
      { id: 'p-stat', group: pageGroup, title: t.nav.stiswbSub.statistics.label, subtitle: '/stiswb-conference/statistics', href: '/stiswb-conference/statistics/', keywords: 'statistics chart accepted papers recharts 1515' },
      { id: 'p-award', group: pageGroup, title: t.nav.stiswbSub.awards.label, subtitle: '/stiswb-conference/awards-for-hs-stiswb', href: '/stiswb-conference/awards-for-hs-stiswb/', keywords: 'awards gold silver bronze medal scoring' },
      { id: 'p-reg', group: pageGroup, title: t.nav.stiswbSub.registration.label, subtitle: '/stiswb-conference/registration', href: '/stiswb-conference/registration/', keywords: 'registration fee package bank ktb payment easychair' },
      { id: 'p-game', group: pageGroup, title: t.nav.boardgame, subtitle: '/stem-city-boardgame', href: '/stem-city-boardgame/', keywords: 'stem city boardgame manual cards pdf บอร์ดเกม' },
      { id: 'p-assca', group: pageGroup, title: t.nav.assca, subtitle: '/assca2026', href: '/assca2026/', keywords: 'assca korea university cryogenics superconducting slri' },
      { id: 'p-mem', group: pageGroup, title: t.nav.membership, subtitle: '/membership', href: '/membership/', keywords: 'membership join member สมัครสมาชิก' },
      { id: 'p-sakura', group: pageGroup, title: t.sakura.title, subtitle: '/sakura-program', href: '/sakura-program/', keywords: 'sakura japan exchange' },
      { id: 'p-contact', group: pageGroup, title: t.nav.contact, subtitle: '/contact-us', href: '/contact-us/', keywords: 'contact chiang mai email whatsapp map' },
      { id: 'l-2027', group: liveGroup, title: 'STISWB 2027 (Kumamoto, Japan)', subtitle: 'https://stiswb.org', href: 'https://stiswb.org', external: true, keywords: 'stiswb 2027 kumamoto official portal' },
      { id: 'l-hs2027', group: liveGroup, title: 'HS-STISWB 2027 (Kumamoto, Japan)', subtitle: 'https://hs.stiswb.org', href: 'https://hs.stiswb.org', external: true, keywords: 'hs-stiswb 2027 high school kumamoto portal' },
    ];

    for (const tp of STISWB_TOPICS) {
      list.push({
        id: `tp-${tp.code}`,
        group: topicGroup,
        title: `${tp.code} — ${lang === 'th' ? tp.th : tp.en}`,
        subtitle: lang === 'th' ? tp.en : tp.th,
        href: '/stiswb-conference/#topics',
        keywords: `${tp.code} ${tp.en} ${tp.th} topic call for papers`,
      });
    }

    for (const pr of PROCEEDINGS_ARCHIVE.slice(0, 10)) {
      list.push({
        id: `pr-${pr.id}`,
        group: procGroup,
        title: `${pr.edition} (${pr.year}) — ${pr.country}`,
        subtitle: pr.venue,
        href: '/stiswb-conference/proceedings/',
        keywords: `${pr.edition} ${pr.year} ${pr.venue} ${pr.host} ${pr.country} proceeding`,
      });
    }

    for (const h of HONORARY_MEMBERS) {
      list.push({
        id: `hm-${h.name}`,
        group: boardGroup,
        title: lang === 'th' ? h.nameTh : h.name,
        subtitle: lang === 'th' ? h.expertiseTh : h.expertiseEn,
        href: '/about-us/#committee',
        keywords: `${h.name} ${h.nameTh} ${h.expertiseEn} ${h.expertiseTh} honorary committee board`,
      });
    }

    for (const m of EXECUTIVE_BOARD) {
      list.push({
        id: `bm-${m.no}`,
        group: boardGroup,
        title: lang === 'th' ? m.nameTh : m.name,
        subtitle: lang === 'th' ? m.roleTh : m.roleEn,
        href: '/about-us/#committee',
        keywords: `${m.name} ${m.nameTh} ${m.roleEn} ${m.roleTh} committee board`,
      });
    }

    return list;
  }, [lang, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries
      .filter((e) => `${e.title} ${e.subtitle} ${e.keywords}`.toLowerCase().includes(q))
      .slice(0, 12);
  }, [entries, query]);

  const handleSelect = (entry: SearchEntry) => {
    onClose();
    if (entry.external) {
      window.open(entry.href, '_blank', 'noopener,noreferrer');
    } else {
      router.push(entry.href);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-900/45 p-4 pt-16 backdrop-blur-sm sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-sky-600" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                className="w-full bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">{t.nav.noResults}</div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(item)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-sky-50/80 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase text-slate-600">
                              {item.group}
                            </span>
                            <span className="truncate text-sm font-semibold text-slate-900">{item.title}</span>
                          </div>
                          <div className="mt-0.5 truncate text-xs text-slate-500">{item.subtitle}</div>
                        </div>
                        {item.external ? (
                          <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                        ) : (
                          <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
