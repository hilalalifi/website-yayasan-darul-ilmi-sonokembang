import type { Metadata } from 'next';
import { fetchActivityById, fetchActivityIds } from '@/lib/supabase';
import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/site';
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

/** Metadata detail berasal dari data aktivitas itu sendiri saat build. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const activity = await fetchActivityById(id);
  if (!activity) {
    return pageMetadata({
      title: 'Aktivitas',
      description:
        'Berita dan kegiatan Yayasan Darul Ilmi Sonokembang dan unit-unitnya di Gondanglegi, Malang.',
      path: `/aktivitas/${id}/`,
    });
  }
  const description =
    activity.ringkasan ||
    (activity.isi_konten ? activity.isi_konten.replace(/\s+/g, ' ').trim().slice(0, 160) : '') ||
    `Berita dan kegiatan Yayasan Darul Ilmi Sonokembang, Gondanglegi, Malang.`;
  return pageMetadata({
    title: activity.judul,
    description,
    path: `/aktivitas/${activity.id}/`,
    image: activity.cover_url,
    type: 'article',
    publishedTime: activity.tanggal_publikasi,
  });
}

export default async function AktivitasDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Data awal saat build: judul dan isi aktivitas tampil di HTML awal.
  const activity = await fetchActivityById(id);
  const articleJsonLd = activity
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: activity.judul,
        description: activity.ringkasan || undefined,
        image: activity.cover_url || undefined,
        datePublished: activity.tanggal_publikasi || undefined,
        author: { '@type': 'Organization', name: SITE.name, url: `${SITE.domain}/` },
        publisher: {
          '@type': 'Organization',
          name: SITE.name,
          logo: { '@type': 'ImageObject', url: SITE.logoUrl },
        },
        mainEntityOfPage: `${SITE.domain}/aktivitas/${activity.id}/`,
      }
    : null;
  return (
    <>
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
      )}
      <ActivityDetail id={id} initialActivity={activity} />
    </>
  );
}
