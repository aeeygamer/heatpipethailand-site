import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | ติดต่อสมาคม สทรร',
  description:
    'Contact the Heat Pipe and Heat System Association (HPA), Thailand — Chiang Mai headquarters address, official email, WhatsApp, and Google Maps location.',
  alternates: { canonical: '/contact-us/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
