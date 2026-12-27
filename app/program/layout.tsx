import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Program Yayasan',
  description:
    'Empat pilar program Yayasan Darul Ilmi Sonokembang di Gondanglegi, Malang: pendidikan keagamaan, pengembangan ekonomi, pemberdayaan masyarakat, dan bantuan kemanusiaan untuk santri dan warga Sonokembang.',
  path: '/program/',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
