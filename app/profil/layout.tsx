import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Profil Yayasan',
  description:
    'Profil Yayasan Darul Ilmi Sonokembang, lembaga nirlaba berdiri tahun 2015 di Sonokembang, Gondanglegi, Malang, yang menaungi Pondok Pesantren Sirojul Ulum As-Sarqowi, sekolah formal, TPQ Raudlatul Ulum, dan Madrasah Diniyah. Sejarah, visi dan misi, legalitas SK Kemenkumham AHU-0003482.AH.01.04.Tahun 2026, serta struktur pengurus.',
  path: '/profil/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
