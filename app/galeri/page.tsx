'use client';

import { useEffect, useMemo, useState } from 'react';
import { fetchGalleries, isSupabaseConfigured } from '@/lib/supabase';
import type { GalleryItem } from '@/lib/types';
import { GALLERY_CATEGORIES } from '@/lib/site';

export default function GaleriPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filter, setFilter] = useState('Semua');
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    fetchGalleries().then((g) => {
      setItems(g);
      setLoaded(true);
    });
  }, []);

  const filtered = useMemo(
    () => (filter === 'Semua' ? items : items.filter((i) => i.kategori === filter)),
    [items, filter],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (lightbox === null) return;
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((i) => (i === null ? i : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft') setLightbox((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length));
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, filtered.length]);

  const current = lightbox !== null ? filtered[lightbox] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-emerald-800">Galeri</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Dokumentasi kegiatan pesantren, sekolah formal, TPQ, Madrasah Diniyah, dan kegiatan sosial yayasan. Klik
        foto untuk memperbesar.
      </p>

      {/* Filter kategori */}
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter kategori galeri">
        {GALLERY_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => {
              setFilter(c);
              setLightbox(null);
            }}
            className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
              filter === c
                ? 'border-emerald-800 bg-emerald-800 text-white'
                : 'border-emerald-800 bg-white text-emerald-800 hover:bg-emerald-800/10'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {!loaded ? (
          <p className="text-slate-500">Memuat galeri…</p>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-emerald-800/30 bg-white p-8 text-center">
            <p className="font-semibold text-emerald-800">Belum ada foto pada kategori ini.</p>
            <p className="mt-1 text-sm text-slate-600">
              {isSupabaseConfigured
                ? 'Panitia dapat menambahkan foto melalui dashboard Supabase (tabel galleries, is_published = true) dan mengunggah gambar ke bucket ydis-assets.'
                : 'Hubungkan Supabase terlebih dahulu (isi .env.local) lalu isi tabel galleries.'}
            </p>
          </div>
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox(idx)}
                className="group block w-full overflow-hidden rounded-xl border border-emerald-800/10 bg-white text-left shadow-sm transition hover:shadow-md"
              >
                {item.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image_url} alt={item.judul ?? 'Foto galeri'} className="w-full object-cover transition group-hover:scale-[1.02]" loading="lazy" />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-emerald-800/10 text-emerald-800">
                    <span className="font-arabic text-2xl" dir="rtl" lang="ar">دار العلم</span>
                  </div>
                )}
                <span className="block p-4">
                  <span className="block text-sm font-bold text-ink">{item.judul ?? 'Tanpa judul'}</span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {item.kategori}
                    {item.keterangan ? ` — ${item.keterangan}` : ''}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.judul ?? 'Foto galeri'}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => setLightbox(null)}
            className="absolute right-4 top-4 rounded-full bg-white/20 px-3 py-2 text-lg font-bold text-white hover:bg-white/40"
          >
            ✕
          </button>
          {filtered.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Foto sebelumnya"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length));
                }}
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 px-3 py-2 text-lg font-bold text-white hover:bg-white/40 sm:left-6"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Foto berikutnya"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox((i) => (i === null ? i : (i + 1) % filtered.length));
                }}
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/20 px-3 py-2 text-lg font-bold text-white hover:bg-white/40 sm:right-6"
              >
                ›
              </button>
            </>
          )}
          <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {current.image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.image_url} alt={current.judul ?? 'Foto galeri'} className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain" />
            )}
            <figcaption className="mt-3 text-center text-sm text-white">
              <span className="font-bold">{current.judul}</span>
              {current.keterangan ? ` — ${current.keterangan}` : ''}
              <span className="block text-xs text-white/70">
                {(lightbox ?? 0) + 1} / {filtered.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
