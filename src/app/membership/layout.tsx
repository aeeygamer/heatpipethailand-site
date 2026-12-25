import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Membership | สมัครสมาชิกสมาคม สทรร',
  description:
    'Official membership categories (Ordinary, Associate, Honorary) and Registrar contact for the Heat Pipe and Heat System Association (HPA), Thailand.',
  alternates: { canonical: '/membership/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
