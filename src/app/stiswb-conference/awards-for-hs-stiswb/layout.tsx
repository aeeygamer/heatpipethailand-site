import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Awards Criteria for HS-STISWB | เกณฑ์รางวัล HS-STISWB',
  description:
    'Peer-review scoring criteria (6 categories) and Gold / Silver / Bronze medal thresholds for High School STISWB Best Paper Awards.',
  alternates: { canonical: '/stiswb-conference/awards-for-hs-stiswb/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
