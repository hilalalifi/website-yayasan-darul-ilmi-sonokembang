import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Galeri',
  description:
    'Galeri dokumentasi kegiatan Pondok Pesantren Sirojul Ulum As-Sarqowi, sekolah formal, TPQ Raudlatul Ulum, Madrasah Diniyah, dan kegiatan sosial Yayasan Darul Ilmi Sonokembang, Gondanglegi, Malang.',
  path: '/galeri/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
