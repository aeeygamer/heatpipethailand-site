import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STISWB Conference Hub & Archives | ศูนย์รวมงานประชุม STISWB',
  description:
    'Gateway to STISWB 2027 (stiswb.org) & HS-STISWB 2027 (hs.stiswb.org) in Kumamoto, plus searchable Call-for-Papers topics, 2009–2026 Proceedings archive, and accepted paper statistics.',
  alternates: { canonical: '/stiswb-conference/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
