import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'High School STISWB (HS-STISWB) | การประชุมระดับมัธยมปลาย | HPA Thailand (สทรร)' },
  description:
    'International STEM conference stage for high school students — gateway to HS-STISWB 2027 (hs.stiswb.org) and preserved 2026 Tsukuba archive.',
  alternates: { canonical: '/stiswb-conference/high-school-stiswb/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
