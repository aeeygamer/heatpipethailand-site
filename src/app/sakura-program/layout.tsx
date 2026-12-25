import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sakura Science Exchange Program | โครงการแลกเปลี่ยน Sakura',
  description:
    'Sakura Science Exchange Program updates and Thailand–Japan academic exchange inquiries coordinated by HPA Thailand.',
  alternates: { canonical: '/sakura-program/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
