'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { fetchActivities, fetchPartners } from '@/lib/supabase';
import { isSupabaseConfigured } from '@/lib/supabase';
import type { Activity, Partner } from '@/lib/types';
import { ActivityCard, formatDate } from '@/components/ActivityCard';
import { SITE } from '@/lib/site';

const PROGRAM_CARDS = [
  {
    href: '/program#pendidikan',
    title: 'Pendidikan Keagamaan',
    desc: 'Pesantren, TPQ Raudlatul Ulum, dan Madrasah Diniyah — membina generasi yang berilmu dan berakhlak Qur’ani.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    href: '/program#pemberdayaan',
    title: 'Pemberdayaan Masyarakat',
    desc: 'Pengajian, kajian, dan pembinaan umat di Sonokembang dan sekitarnya — menguatkan ukhuwah dan kemandirian warga.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    href: '/program#ekonomi',
    title: 'Pengembangan Ekonomi',
    desc: 'Mendorong kemandirian ekonomi santri dan masyarakat melalui usaha produktif dan wakaf yang dikelola amanah.',
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

/** Hero: foto latar opsional public/images/hero.jpg; bila file belum ada, fallback gradasi emerald + pola SVG. */
function Hero() {
  const [hasImage, setHasImage] = useState(true);
  return (
    <section className="relative overflow-hidden bg-emerald-800">
      {hasImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/hero.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setHasImage(false)}
        />
      )}
      <div className="hero-pattern absolute inset-0" style={{ backgroundColor: 'rgba(6, 95, 70, 0.78)' }} aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <p className="font-arabic text-2xl text-gold-500 sm:text-3xl" dir="rtl" lang="ar">
          يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنْكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-emerald-100/90">
          “Allah meninggikan orang-orang yang beriman di antara kamu dan orang-orang yang diberi ilmu beberapa
          derajat.” (QS. Al-Mujadalah: 11)
        </p>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Mencetak Generasi Berilmu, Berakhlak Qur&rsquo;ani, dan Mandiri
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-emerald-50/95">
          Yayasan Darul Ilmi Sonokembang menaungi pesantren, sekolah formal, TPQ, dan Madrasah Diniyah di
          Sonokembang, Gondanglegi, Malang — mengabdi untuk ilmu, akhlak, dan kemandirian umat sejak 2015.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/kontak-donasi"
            className="w-full rounded-lg bg-gold-500 px-7 py-3 text-base font-bold text-white shadow-lg transition hover:bg-gold-600 sm:w-auto"
          >
            Danai Program
          </Link>
          <Link
            href="/kontak-donasi#mitra"
            className="w-full rounded-lg border-2 border-white px-7 py-3 text-base font-bold text-white transition hover:bg-white hover:text-emerald-800 sm:w-auto"
          >
            Bermitra dengan Kami
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomeClient({
  initialActivities,
  initialPartners,
}: {
  initialActivities: Activity[];
  initialPartners: Partner[];
}) {
  // Data awal dari build (server) supaya aktivitas terbaru sudah ada di HTML
  // awal; klien tetap menyegarkan data setelah halaman tampil.
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [partners, setPartners] = useState<Partner[]>(initialPartners);
  const [loaded, setLoaded] = useState(initialActivities.length > 0);
  // Geseran kartu aktivitas di ponsel + titik penandanya.
  const swipeRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    Promise.all([fetchActivities(4), fetchPartners()]).then(([a, p]) => {
      if (a.length > 0) setActivities(a);
      if (p.length > 0) setPartners(p);
      setLoaded(true);
    });
  }, []);

  return (
    <>
      <Hero />

      {/* Program Kami */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold text-emerald-800">Program Kami</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-600">
          Tiga bidang pengabdian yayasan untuk umat — pendidikan, pemberdayaan, dan ekonomi.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PROGRAM_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-xl border border-emerald-800/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-800/10 text-emerald-800 transition group-hover:bg-emerald-800 group-hover:text-white">
                {card.icon}
              </span>
              <h3 className="mt-4 text-xl font-bold text-ink">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
              <span className="mt-4 inline-block text-sm font-bold text-gold-600 group-hover:underline">
                Selengkapnya →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Aktivitas terbaru */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-emerald-800">Aktivitas Terbaru</h2>
              <p className="mt-2 text-slate-600">Berita dan kegiatan terbaru dari unit-unit Yayasan Darul Ilmi Sonokembang.</p>
            </div>
            <Link
              href="/aktivitas"
              className="rounded-lg border-2 border-emerald-800 px-4 py-2 text-sm font-bold text-emerald-800 transition hover:bg-emerald-800 hover:text-white"
            >
              Lihat Semua Aktivitas →
            </Link>
          </div>
          <div className="mt-8">
            {!loaded ? (
              <p className="text-slate-500">Memuat aktivitas…</p>
            ) : activities.length === 0 ? (
              <div className="rounded-xl border border-dashed border-emerald-800/30 bg-cream p-8 text-center">
                <p className="font-semibold text-emerald-800">Belum ada aktivitas yang diterbitkan.</p>
                <p className="mt-1 text-sm text-slate-600">
                  {isSupabaseConfigured
                    ? 'Berita dan kegiatan terbaru yayasan akan tampil di halaman ini.'
                    : 'Berita dan kegiatan terbaru yayasan akan tampil di halaman ini.'}
                </p>
              </div>
            ) : (
              <>
                {/* Ponsel: kartu geser menyamping + titik penanda */}
                <div className="md:hidden">
                  <div
                    ref={swipeRef}
                    onScroll={() => {
                      const el = swipeRef.current;
                      if (!el) return;
                      const card = el.firstElementChild as HTMLElement | null;
                      if (!card) return;
                      const step = card.offsetWidth + 16;
                      setActiveSlide(Math.min(activities.length - 1, Math.round(el.scrollLeft / step)));
                    }}
                    className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {activities.map((a) => (
                      <div key={a.id} className="w-[85%] shrink-0 snap-center">
                        <ActivityCard activity={a} />
                      </div>
                    ))}
                  </div>
                  {activities.length > 1 && (
                    <div className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
                      {activities.map((a, i) => (
                        <span
                          key={a.id}
                          className={`h-2 rounded-full transition-all ${
                            i === activeSlide ? 'w-5 bg-emerald-800' : 'w-2 bg-emerald-800/25'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Desktop: berita terbaru besar di kiri, berita sebelumnya di kanan */}
                <div className="hidden gap-6 md:grid md:grid-cols-2">
                  {(() => {
                    const [latest, ...older] = activities;
                    return (
                      <>
                        <article className="flex flex-col overflow-hidden rounded-xl border border-emerald-800/10 bg-white shadow-sm transition hover:shadow-md">
                          {latest.cover_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={latest.cover_url} alt={latest.judul} className="h-72 w-full object-cover lg:h-80" loading="lazy" />
                          ) : (
                            <div className="flex h-72 w-full items-center justify-center bg-emerald-800/10 text-emerald-800 lg:h-80">
                              <span className="font-arabic text-4xl" dir="rtl" lang="ar">دار العلم</span>
                            </div>
                          )}
                          <div className="flex flex-1 flex-col p-6">
                            <div className="flex items-center gap-2 text-xs">
                              {latest.kategori && (
                                <span className="rounded-full bg-emerald-800 px-2.5 py-1 font-semibold text-white">{latest.kategori}</span>
                              )}
                              <time className="text-slate-500">{formatDate(latest.tanggal_publikasi)}</time>
                            </div>
                            <h3 className="mt-3 text-2xl font-bold leading-snug text-ink">{latest.judul}</h3>
                            {latest.ringkasan && (
                              <p className="mt-2 flex-1 leading-relaxed text-slate-600">{latest.ringkasan}</p>
                            )}
                            <Link
                              href={`/aktivitas/${latest.id}`}
                              className="mt-4 text-sm font-bold text-emerald-800 hover:text-gold-600 hover:underline"
                            >
                              Baca Selengkapnya →
                            </Link>
                          </div>
                        </article>
                        <div className="flex flex-col divide-y divide-emerald-800/10">
                          {older.map((a) => (
                            <Link
                              key={a.id}
                              href={`/aktivitas/${a.id}`}
                              className="group flex gap-4 py-4 first:pt-0 last:pb-0"
                            >
                              {a.cover_url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={a.cover_url}
                                  alt={a.judul}
                                  className="h-20 w-28 shrink-0 rounded-lg object-cover"
                                  loading="lazy"
                                />
                              ) : (
                                <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-lg bg-emerald-800/10 text-emerald-800">
                                  <span className="font-arabic text-xl" dir="rtl" lang="ar">دار العلم</span>
                                </div>
                              )}
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 text-xs">
                                  {a.kategori && (
                                    <span className="rounded-full bg-emerald-800 px-2.5 py-1 font-semibold text-white">{a.kategori}</span>
                                  )}
                                  <time className="text-slate-500">{formatDate(a.tanggal_publikasi)}</time>
                                </div>
                                <h3 className="mt-2 font-bold leading-snug text-ink group-hover:text-emerald-800">{a.judul}</h3>
                                <span className="mt-1 inline-block text-sm font-bold text-emerald-800 group-hover:text-gold-600 group-hover:underline">
                                  Selengkapnya →
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Mitra Kolaborasi — CONDITIONAL RENDERING: seluruh section disembunyikan bila tidak ada mitra aktif. */}
      {partners.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-emerald-800">Mitra Kolaborasi</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-slate-600">
            Bersama mitra-mitra yang mendukung dakwah dan pendidikan di Sonokembang.
          </p>
          <div className="mt-8 flex flex-wrap items-start justify-center gap-8">
            {partners.map((p) => {
              const inner = (
                <>
                  {p.logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.logo_url}
                      alt={`Logo ${p.nama_mitra}`}
                      className="h-16 w-auto object-contain grayscale transition duration-300 hover:grayscale-0"
                      loading="lazy"
                    />
                  ) : (
                    <span className="flex h-16 items-center justify-center rounded-lg bg-emerald-800/10 px-4 text-lg font-extrabold text-emerald-800">
                      {p.nama_mitra}
                    </span>
                  )}
                  <span className="mt-2 text-center text-sm font-semibold text-ink">{p.nama_mitra}</span>
                </>
              );
              return p.website_url ? (
                <a
                  key={p.id}
                  href={p.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-40 flex-col items-center"
                >
                  {inner}
                </a>
              ) : (
                <div key={p.id} className="flex w-40 flex-col items-center">
                  {inner}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Ajakan */}
      <section className="bg-emerald-800 py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold text-white">Dukung Dakwah &amp; Pendidikan di Sonokembang</h2>
          <p className="mt-3 text-emerald-50/90">
            Donasi dan kemitraan Anda menjadi amal jariyah yang mengalir — untuk santri, guru, dan masyarakat.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/kontak-donasi"
              className="rounded-lg bg-gold-500 px-7 py-3 font-bold text-white shadow transition hover:bg-gold-600"
            >
              Donasi Sekarang
            </Link>
            <a
              href={SITE.pesantrenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border-2 border-white px-7 py-3 font-bold text-white transition hover:bg-white hover:text-emerald-800"
            >
              Kunjungi Website Pesantren →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
