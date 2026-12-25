import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STISWB 2026 Registration Archive | คลังข้อมูลลงทะเบียนปี 2026',
  description:
    'Preserved 2026 Tsukuba conference registration archive. For STISWB 2027 registration updates, visit stiswb.org.',
  alternates: { canonical: '/stiswb-conference/registration/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
