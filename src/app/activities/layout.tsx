import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Activities & Past Projects | ผลงานและกิจกรรมของสมาคม',
  description:
    'Key initiatives coordinated by HPA Thailand: ASSCA 2026 Team Thailand delegation, Stem City Educational Boardgame, Joint 22nd IHPC & 16th IHPS, and Sakura Science Exchange Program.',
  alternates: { canonical: '/activities/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
