'use client';

import React, { useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import HomePage from '../page';

export default function ThaiHomePage() {
  const { setLang } = useLanguage();

  useEffect(() => {
    setLang('th');
  }, [setLang]);

  return <HomePage />;
}
