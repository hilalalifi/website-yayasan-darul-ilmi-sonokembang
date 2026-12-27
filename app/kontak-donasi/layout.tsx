import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Kontak & Donasi',
  description:
    'Kontak dan donasi Yayasan Darul Ilmi Sonokembang, Dusun Sonokembang RT 01 RW 04, Sepanjang, Gondanglegi, Kab. Malang 65174. Salurkan donasi, konfirmasikan transfer, atau ajukan kemitraan.',
  path: '/kontak-donasi/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
