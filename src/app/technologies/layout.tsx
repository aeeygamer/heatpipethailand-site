import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Heat Pipe Technologies (HP, TS, LHP, LTS, PHP, VC) | เทคโนโลยีท่อความร้อน',
  description:
    'Interactive engineering guide to two-phase heat transfer and 6 core heat pipe architectures: Heat Pipes, Thermosyphons, Loop Heat Pipes, Loop Thermosyphons, Pulsating Heat Pipes, and Vapor Chambers.',
  alternates: { canonical: '/technologies/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
