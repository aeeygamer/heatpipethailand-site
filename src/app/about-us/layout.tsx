import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us & Executive Committee | เกี่ยวกับสมาคมและคณะกรรมการ',
  description:
    'Executive Board hierarchy, Honorary Members, governance mandate, and academic partner network of the Heat Pipe and Heat System Association (HPA), Thailand.',
  alternates: { canonical: '/about-us/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
