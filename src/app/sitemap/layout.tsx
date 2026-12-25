import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sitemap | แผนผังเว็บไซต์',
  description: 'Complete page index of Heat Pipe and Heat System Association (HPA), Thailand.',
  alternates: { canonical: '/sitemap/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
