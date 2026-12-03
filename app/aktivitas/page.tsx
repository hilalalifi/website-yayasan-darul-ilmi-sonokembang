'use client';

import { useEffect, useState } from 'react';
import { fetchActivities, isSupabaseConfigured } from '@/lib/supabase';
import type { Activity } from '@/lib/types';
import { ActivityCard } from '@/components/ActivityCard';

export default function AktivitasPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetchActivities().then((a) => {
      setActivities(a);
      setLoaded(true);
    });
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-emerald-800">Aktivitas</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Berita dan kegiatan terbaru dari Yayasan Darul Ilmi Sonokembang dan unit-unitnya, terbaru dulu.
      </p>
      <div className="mt-8">
        {!loaded ? (
          <p className="text-slate-500">Memuat aktivitas…</p>
        ) : activities.length === 0 ? (
          <div className="rounded-xl border border-dashed border-emerald-800/30 bg-white p-8 text-center">
            <p className="font-semibold text-emerald-800">Belum ada aktivitas yang diterbitkan.</p>
            <p className="mt-1 text-sm text-slate-600">
              {isSupabaseConfigured
                ? 'Panitia dapat menambahkan berita/kegiatan melalui dashboard Supabase (tabel activities, is_published = true).'
                : 'Hubungkan Supabase terlebih dahulu (isi .env.local) lalu terbitkan aktivitas di tabel activities.'}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <ActivityCard key={a.id} activity={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
