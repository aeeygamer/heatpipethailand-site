import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STISWB Accepted Paper Statistics (1,515+ Papers) | สถิติบทความ STISWB',
  description:
    'Interactive statistics chart of 1,515+ accepted research papers across STISWB I–XVII (2009–2025) and STISWB XVIII (2026).',
  alternates: { canonical: '/stiswb-conference/statistics/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
