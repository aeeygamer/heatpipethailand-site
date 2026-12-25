import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STISWB 2025 Conference Program Archive (Taiwan) | กำหนดการ STISWB 2025',
  description: 'Archived 4-day conference program, tentative schedule PDF, and Taiwan venue/local guide from STISWB 2025.',
  alternates: { canonical: '/archive/stiswb-2025/conference-program/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
