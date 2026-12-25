import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/AppShell';

const SITE_URL = 'https://www.heatpipethailand.org';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Heat Pipe and Heat System Association (HPA), Thailand | สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย',
    template: '%s | HPA Thailand (สทรร)',
  },
  description:
    'Official website of the Heat Pipe and Heat System Association (HPA), Thailand (สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย) — promoting science, technology, and innovation in heat pipes, thermal systems, and energy engineering.',
  keywords: [
    'Heat Pipe and Heat System Association',
    'HPA Thailand',
    'สมาคมท่อความร้อนและระบบความร้อน',
    'สทรร',
    'ท่อความร้อน',
    'Heat Pipe',
    'Thermosyphon',
    'Pulsating Heat Pipe',
    'STISWB',
    'ASSCA 2026',
    'Stem City Boardgame',
  ],
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      th: '/th/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['th_TH'],
    url: SITE_URL,
    siteName: 'Heat Pipe and Heat System Association (HPA), Thailand',
    title: 'Heat Pipe and Heat System Association (HPA), Thailand | สทรร',
    description:
      'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย — ส่งเสริมวิทยาศาสตร์ เทคโนโลยี และนวัตกรรมด้านท่อความร้อน ระบบพลังงาน และการควบคุมอย่างยั่งยืน',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Heat Pipe and Heat System Association (HPA), Thailand',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Heat Pipe and Heat System Association (HPA), Thailand | สทรร',
    description:
      'Promoting science, technology, and innovation in heat pipes, thermal systems, and energy engineering.',
    images: ['/og-image.png'],
  },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Heat Pipe and Heat System Association (HPA), Thailand',
  alternateName: ['HPA Thailand', 'สทรร', 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย'],
  url: SITE_URL,
  logo: `${SITE_URL}/images/hpa-logo-transparent.png`,
  email: 'heatpipethailand@hotmail.com',
  foundingDate: '2024-08-01',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 82 Chang Phueak Road, Si Phum Subdistrict, Mueang Chiang Mai',
    addressLocality: 'Chiang Mai',
    postalCode: '50200',
    addressCountry: 'TH',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="lab-grid-bg min-h-screen bg-[#f8fafc] text-slate-900 antialiased">
        <AppShell>{children}</AppShell>
        {/* Cloudflare Web Analytics (free, cookie-free) */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "c0a6a494be4241dd95d1ce09ae84391b"}'
        />
      </body>
    </html>
  );
}
