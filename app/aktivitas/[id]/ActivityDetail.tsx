'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchActivityById, isSupabaseConfigured } from '@/lib/supabase';
import type { Activity } from '@/lib/types';
import { formatDate } from '@/components/ActivityCard';

export function ActivityDetail({ id }: { id: string }) {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetchActivityById(id).then((a) => {
      setActivity(a);
      setLoaded(true);
    });
  }, [id]);

  if (!loaded) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <p className="text-slate-500">Memuat aktivitas…</p>
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-extrabold text-emerald-800">Aktivitas tidak ditemukan</h1>
        <p className="mt-3 text-slate-600">
          {isSupabaseConfigured
            ? 'Aktivitas ini mungkin belum diterbitkan atau sudah dihapus.'
            : 'Supabase belum dihubungkan, sehingga detail aktivitas belum dapat dimuat. Isi .env.local lalu build ulang.'}
        </p>
        <Link href="/aktivitas" className="mt-6 inline-block font-bold text-emerald-800 hover:underline">
          ← Kembali ke Daftar Aktivitas
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link href="/aktivitas" className="text-sm font-bold text-emerald-800 hover:underline">
        ← Semua Aktivitas
      </Link>
      <div className="mt-4 flex items-center gap-2 text-xs">
        {activity.kategori && (
          <span className="rounded-full bg-emerald-800 px-2.5 py-1 font-semibold text-white">{activity.kategori}</span>
        )}
        <time className="text-slate-500">{formatDate(activity.tanggal_publikasi)}</time>
      </div>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">{activity.judul}</h1>
      {activity.cover_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={activity.cover_url} alt={activity.judul} className="mt-6 w-full rounded-xl object-cover" />
      )}
      {activity.ringkasan && (
        <p className="mt-6 text-lg font-semibold leading-relaxed text-slate-700">{activity.ringkasan}</p>
      )}
      {activity.isi_konten && (
        <div className="mt-4 whitespace-pre-line leading-relaxed text-slate-700">{activity.isi_konten}</div>
      )}
    </article>
  );
}
