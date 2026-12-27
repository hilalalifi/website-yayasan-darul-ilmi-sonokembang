import { fetchActivities, fetchPartners } from '@/lib/supabase';
import { HomeClient } from './HomeClient';

/**
 * Beranda (server): aktivitas dan mitra diambil saat build supaya judul
 * aktivitas terbaru sudah tampil di HTML awal untuk crawler dan pengunjung,
 * bukan menunggu muatan sisi klien. Komponen klien tetap menyegarkan data.
 * Metadata beranda berasal dari app/layout.tsx.
 */
export default async function HomePage() {
  const [activities, partners] = await Promise.all([fetchActivities(4), fetchPartners()]);
  return <HomeClient initialActivities={activities} initialPartners={partners} />;
}
