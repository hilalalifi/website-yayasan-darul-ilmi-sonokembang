import type { Metadata } from 'next';
import { fetchActivities } from '@/lib/supabase';
import { pageMetadata } from '@/lib/seo';
import { AktivitasClient } from './AktivitasClient';

export const metadata: Metadata = pageMetadata({
  title: 'Aktivitas',
  description:
    'Berita dan kegiatan terbaru Yayasan Darul Ilmi Sonokembang dan unit-unitnya, Pondok Pesantren Sirojul Ulum As-Sarqowi, sekolah formal, TPQ Raudlatul Ulum, dan Madrasah Diniyah di Gondanglegi, Malang.',
  path: '/aktivitas/',
});

/**
 * Daftar aktivitas (server): data diambil saat build supaya judul aktivitas
 * sudah ada di HTML awal. Komponen klien tetap menyegarkan data.
 */
export default async function AktivitasPage() {
  const activities = await fetchActivities();
  return <AktivitasClient initialActivities={activities} />;
}
