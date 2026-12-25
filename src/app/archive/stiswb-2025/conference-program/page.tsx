'use client';

import React from 'react';
import Link from 'next/link';
import {
  Archive,
  ArrowRight,
  Building2,
  Calendar,
  Download,
  ExternalLink,
  Images,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { EXTERNAL_LINKS, FLAGSHIP_2027 } from '@/data/shared';
import { STISWB_2025_GALLERY } from '@/data/media';
import { PhotoGallery } from '@/components/PhotoGallery';

const SCHEDULE_DAYS = [
  {
    day: 'Day 1 · Sunday, 20 July 2025',
    items: [
      { time: '09:00 – 16:00', title: 'Registration and check-in at Tao Garden Hotel' },
      { time: '17:00 – 20:00', title: 'Organizing Committee Meeting' },
    ],
  },
  {
    day: 'Day 2 · Monday, 21 July 2025',
    items: [
      { time: '09:00 – 09:10', title: 'Opening Ceremony (Conference Room 1) — MC: Prof. Dr. Budsaba Kanoksilapatham' },
      { time: '09:10 – 09:25', title: 'Welcome Remarks by Prof. Dr. Shung Wen Kang' },
      { time: '09:25 – 09:40', title: 'Welcome Remarks by the President of the Heat Pipe and Heat System Association (HPA), Thailand' },
      { time: '09:40 – 09:50', title: 'Ceremonial Presentation of Souvenirs' },
      { time: '09:50 – 10:10', title: 'Keynote Speaker: Prof. Shung Wen Kang' },
      { time: '10:10 – 10:20', title: 'Group Photo with Distinguished Guests' },
      { time: '10:20 – 10:40', title: 'Coffee Break' },
      { time: '10:40 – 17:00', title: 'Parallel Oral Presentations (Conference Rooms 1 & 2)' },
    ],
  },
  {
    day: 'Day 3 · Tuesday, 22 July 2025',
    items: [
      { time: '09:00 – 17:00', title: 'Full-Day Parallel Presentations + Collaboration Session (Rooms 1 & 2)' },
      { time: 'Afternoon (Room 1)', title: 'Highlight: 1st High School Student Research Showcase (HS-STISWB 2025)' },
      { time: 'Afternoon (Room 2)', title: 'Thailand–Taiwan Academic Cooperation Session (Part I) — Cross-institutional research networks & student mobility' },
    ],
  },
  {
    day: 'Day 4 · Wednesday, 23 July 2025',
    items: [
      { time: '09:00 – 13:00', title: 'Thailand–Taiwan Academic Cooperation Session (Part II) & Visit to Partner Institutions in Taiwan' },
      { time: '13:00 – 18:00', title: 'Cultural Exploration Program in Taipei' },
      { time: '18:00 – 18:30', title: 'Room Check-in at Midtown Richardson Taipei Hotel' },
    ],
  },
];

export default function ArchiveStiswb2025ProgramPage() {
  const { lang } = useLanguage();
  const isTh = lang === 'th';

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white/85 py-14 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono-tech text-xs font-semibold uppercase tracking-wider text-amber-800">
            <Archive className="h-3.5 w-3.5" />
            {isTh ? 'คลังข้อมูลย้อนหลัง · STISWB 2025 (ไต้หวัน)' : 'HISTORICAL ARCHIVE · STISWB 2025 (TAIWAN)'}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {isTh
              ? 'กำหนดการประชุม STISWB 2025 (ครั้งที่ 17 — เถาหยวน และไทเป ไต้หวัน)'
              : 'STISWB 2025 Conference Program (17th Edition — Taiwan)'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            20–23 July 2025 · Tao Garden Hotel, Taoyuan (20–22 July) &amp; Midtown Richardson Hotel, Taipei (23 July)
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={EXTERNAL_LINKS.stiswb2025SchedulePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700"
            >
              <Download className="h-4 w-4" />
              {isTh ? 'ดาวน์โหลดกำหนดการฉบับร่าง (PDF)' : 'Download Tentative Schedule (PDF)'}
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
            <Link
              href="/archive/stiswb-2025/registration/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-700"
            >
              {isTh ? 'ข้อมูลการลงทะเบียน 2025' : '2025 Registration Archive'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={FLAGSHIP_2027.stiswb.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-5 text-sm font-semibold text-sky-800 hover:bg-sky-100"
            >
              {isTh ? 'ไปที่ STISWB 2027 (ล่าสุด)' : 'Go to STISWB 2027 (Live)'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* 4-Day Schedule */}
        <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
          <Calendar className="h-4 w-4" />
          {isTh ? 'กำหนดการ 4 วัน (20–23 กรกฎาคม 2025)' : '4-DAY PROGRAM TIMELINE (20–23 JULY 2025)'}
        </div>
        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          {SCHEDULE_DAYS.map((block) => (
            <div key={block.day} className="glass-card rounded-2xl p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">{block.day}</h2>
              <ul className="mt-4 space-y-3">
                {block.items.map((item) => (
                  <li key={`${item.time}-${item.title}`} className="flex flex-col gap-1 border-l-2 border-sky-200 pl-3.5 sm:flex-row sm:gap-3">
                    <span className="shrink-0 font-mono-tech text-xs font-semibold text-sky-700 sm:w-32">
                      {item.time}
                    </span>
                    <span className="text-sm text-slate-700">{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hotels & Local Guide */}
        <div className="mt-14">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
            <Building2 className="h-4 w-4" />
            {isTh ? 'โรงแรมที่พักและคู่มือสถานที่ใกล้เคียง (ไต้หวัน)' : 'STAY LOCAL: HOTELS, EATS & SIGHTS'}
          </div>

          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            {/* Tao Garden Hotel */}
            <div className="glass-card rounded-2xl border-t-4 border-t-sky-600 p-6 sm:p-7">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
                20–22 JULY 2025 (3 NIGHTS)
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">Tao Garden Hotel, Taoyuan</h3>
              <p className="mt-1 inline-flex items-start gap-1.5 text-xs text-slate-500">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                No. 151, Fuxing Road, Taoyuan District, Taoyuan City, Taiwan
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Peaceful hotel 30 minutes from Taoyuan International Airport with cafés, street food, and department stores within 10–15 minutes.
              </p>

              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li><strong>Nearby Cafés &amp; Bakeries:</strong> Louisa Coffee (Zhonghua Rd), 85°C Bakery Café (~21:00–22:00)</li>
                <li><strong>Tao Garden Lobby Lounge:</strong> Drinks &amp; snacks inside the hotel (~22:00)</li>
                <li><strong>Taoyuan Night Market (夜市):</strong> ~2.5 km (~8 min taxi), open daily 17:00–23:00</li>
                <li><strong>SOGO / Shin Kong Mitsukoshi (Taoyuan Station):</strong> ~4.5 km (~12 min taxi), 11:00–21:30</li>
              </ul>

              <a
                href="http://www.taogarden.com.tw/about.asp"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline"
              >
                www.taogarden.com.tw
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Midtown Richardson Hotel */}
            <div className="glass-card rounded-2xl border-t-4 border-t-orange-500 p-6 sm:p-7">
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-orange-600">
                23 JULY 2025 (1 NIGHT)
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">Midtown Richardson Hotel, Taipei</h3>
              <p className="mt-1 inline-flex items-start gap-1.5 text-xs text-slate-500">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                No. 4, Xiushan St, Zhongzheng District, Taipei City, Taiwan 100 · MRT Ximen Station (Exit 5)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Located directly in the heart of Ximending (西門町), Taipei’s vibrant youth, shopping, and street-food district — all walkable within 5–7 minutes.
              </p>

              <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                <li><strong>Ximending Walking Street:</strong> Fashion, souvenirs, cosmetics (11:00–23:00+)</li>
                <li><strong>Red House Theater &amp; Creative Market (紅樓劇場):</strong> 3-minute walk, indie crafts &amp; cafés</li>
                <li><strong>Street Food Galore:</strong> Ay Chung Flour-Rice Noodles (阿宗麵線), Taiwanese fried chicken, shaved ice</li>
                <li><strong>Late-night Fun:</strong> Don Quijote Taiwan, arcades, gachapon, and dessert bars</li>
              </ul>

              <div className="mt-5 inline-flex items-center gap-1.5 font-mono-tech text-xs text-slate-500">
                <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                www.midtownrichardson.com
              </div>
            </div>
          </div>
        </div>

        {/* 2025 Venue & Taiwan Photo Gallery */}
        <div className="mt-14">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-sky-700">
            <Images className="h-4 w-4" />
            {isTh
              ? `ภาพสถานที่และคู่มือ STISWB 2025 (${STISWB_2025_GALLERY.length} ภาพ)`
              : `STISWB 2025 VENUE & LOCAL GUIDE GALLERY (${STISWB_2025_GALLERY.length} PHOTOS)`}
          </div>
          <div className="mt-5">
            <PhotoGallery
              images={STISWB_2025_GALLERY}
              altPrefix="STISWB 2025 Taiwan venue and local guide"
              initialCount={12}
              columns="grid-4"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
