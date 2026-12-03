import { fetchActivityIds } from '@/lib/supabase';
import { ActivityDetail } from './ActivityDetail';

/**
 * Static export: halaman detail di-pre-render untuk setiap aktivitas yang
 * terbit SAAT BUILD (bila env Supabase terisi). Bila env kosong saat build,
 * hanya halaman placeholder /aktivitas/contoh yang di-pre-render (menampilkan
 * empty state); halaman detail asli terbentuk setelah build ulang saat
 * Supabase terhubung.
 */
export async function generateStaticParams(): Promise<{ id: string }[]> {
  const ids = await fetchActivityIds();
  // Next.js (output: export) menolak generateStaticParams yang mengembalikan
  // array kosong. Bila belum ada aktivitas terbit saat build, pakai param
  // placeholder "contoh" — halaman itu menampilkan empty state yang sopan,
  // dan halaman detail asli terbentuk setelah build ulang saat Supabase terisi.
  if (ids.length === 0) return [{ id: 'contoh' }];
  return ids.map((id) => ({ id: String(id) }));
}

export default async function AktivitasDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ActivityDetail id={id} />;
}
