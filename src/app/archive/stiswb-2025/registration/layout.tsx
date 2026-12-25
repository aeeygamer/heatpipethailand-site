import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'STISWB 2025 Registration Archive (Taiwan) | คลังลงทะเบียน STISWB 2025',
  description: 'Archived registration details, hotels, and airport shuttle schedule from STISWB 2025 in Taoyuan & Taipei, Taiwan.',
  alternates: { canonical: '/archive/stiswb-2025/registration/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
