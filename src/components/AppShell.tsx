'use client';

import React, { useEffect, useState } from 'react';
import { LanguageProvider } from '@/context/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { QuickSearch } from '@/components/QuickSearch';
import { Footer, BackToTop } from '@/components/Footer';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar onOpenSearch={() => setSearchOpen(true)} />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <QuickSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      </div>
    </LanguageProvider>
  );
}
