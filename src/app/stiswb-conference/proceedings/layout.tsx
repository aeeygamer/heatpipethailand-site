import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'STISWB Proceedings Archive (2009–2026) | คลัง Proceedings | HPA Thailand (สทรร)' },
  description:
    'Searchable archive of STISWB (I–XVIII) and HS-STISWB (1st–2nd) conference proceedings with 15 downloadable PDF volumes.',
  alternates: { canonical: '/stiswb-conference/proceedings/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
