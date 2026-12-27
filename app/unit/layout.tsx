import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Unit Kegiatan',
  description:
    'Unit kegiatan Yayasan Darul Ilmi Sonokembang: Pondok Pesantren Sirojul Ulum As-Sarqowi, sekolah formal, TPQ Raudlatul Ulum, dan Madrasah Diniyah di Sonokembang, Gondanglegi, Malang.',
  path: '/unit/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
