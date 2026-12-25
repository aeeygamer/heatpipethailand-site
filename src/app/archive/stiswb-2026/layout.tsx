import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STISWB 2026 Archive (18th Edition, Tsukuba) | คลังงานประชุม STISWB 2026',
  description:
    'Complete preserved archive of the 18th STISWB 2026 at Epochal Tsukuba International Congress Center, Japan — schedule, venue, documents, packages, and committees.',
  alternates: { canonical: '/archive/stiswb-2026/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
