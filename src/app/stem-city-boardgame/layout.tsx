import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Stem City Boardgame — Manuals & Pilot Gallery | บอร์ดเกมส์ Stem City',
  description:
    'Classroom-piloted STEM educational boardgame by HPA Thailand with free downloadable playing manual PDF, card descriptions PDF, and 23 workshop photos.',
  alternates: { canonical: '/stem-city-boardgame/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
