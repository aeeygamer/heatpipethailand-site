'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { enData, type SiteDictionary } from '@/data/en';
import { thData } from '@/data/th';

export type Lang = 'en' | 'th';

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  t: SiteDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: enData,
});

const STORAGE_KEY = 'hpa_next_lang';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Pages under /th are pre-rendered in Thai so search engines and first paint see Thai content.
  const pathname = usePathname() || '/';
  const isThaiRoute = pathname === '/th' || pathname.startsWith('/th/');
  const [lang, setLangState] = useState<Lang>(isThaiRoute ? 'th' : 'en');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('lang');
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const initial: Lang = q === 'th' || q === 'en' ? q : isThaiRoute ? 'th' : saved === 'th' ? 'th' : 'en';
      setLangState(initial);
      document.documentElement.setAttribute('data-lang', initial);
      document.documentElement.setAttribute('lang', initial);
      if (q === 'th' || q === 'en') {
        window.localStorage.setItem(STORAGE_KEY, q);
      }
    } catch {
      // ignore storage errors
    }
  }, [isThaiRoute]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.setAttribute('data-lang', next);
    document.documentElement.setAttribute('lang', next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next);
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'th' : 'en');
  }, [lang, setLang]);

  const t = lang === 'th' ? thData : enData;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
