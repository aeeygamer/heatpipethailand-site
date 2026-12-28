import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ASSCA 2026 Team Thailand Delegation | คณะผู้แทนไทย ASSCA 2026',
  description:
    'Thai delegation from SU, CMU, NU, RMUTL, and SLRI coordinated by HPA Thailand at the 7th Asian School on Superconductivity and Cryogenics for Accelerators (Korea University, Feb 2026).',
  alternates: { canonical: '/assca2026/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
