import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย (สทรร)',
  description:
    'เว็บไซต์อย่างเป็นทางการของสมาคมท่อความร้อนและระบบความร้อน ประเทศไทย (HPA Thailand) ส่งเสริมวิทยาศาสตร์ เทคโนโลยี และนวัตกรรมด้านท่อความร้อน ระบบพลังงาน และการควบคุมอย่างยั่งยืน',
  alternates: {
    canonical: '/th/',
    languages: {
      en: '/',
      th: '/th/',
    },
  },
  openGraph: {
    locale: 'th_TH',
    title: 'สมาคมท่อความร้อนและระบบความร้อน ประเทศไทย (สทรร / HPA)',
    description:
      'ส่งเสริมวิทยาศาสตร์ เทคโนโลยี และนวัตกรรมด้านท่อความร้อน ระบบพลังงาน และการควบคุมอย่างยั่งยืน',
    images: ['/og-image.png'],
  },
};

export default function ThaiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
