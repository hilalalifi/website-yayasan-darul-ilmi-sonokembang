'use client';

import { useEffect, useState } from 'react';
import { fetchPrograms, isSupabaseConfigured } from '@/lib/supabase';
import type { ProgramItem } from '@/lib/types';

const PILLARS = [
  {
    id: 'pendidikan',
    title: 'Pendidikan',
    desc: 'Pendidikan keagamaan dan formal bagi santri dan masyarakat: Pondok Pesantren Sirojul Ulum As-Sarqowi, sekolah formal (SMP PGRI AS SARQOWI dan MA), TPQ Raudlatul Ulum, serta Madrasah Diniyah. Kurikulumnya memadukan ilmu agama dan ilmu umum, dengan pembinaan akhlak Qur’ani dalam keseharian santri.',
    points: ['Pondok Pesantren Sirojul Ulum As-Sarqowi', 'Sekolah formal (SMP & MA)', 'TPQ Raudlatul Ulum', 'Madrasah Diniyah'],
  },
  {
    id: 'ekonomi',
    title: 'Pengembangan Ekonomi',
    desc: 'Mendorong kemandirian ekonomi santri, alumni, dan masyarakat sekitar pesantren melalui usaha produktif, pelatihan keterampilan, dan pengelolaan wakaf produktif secara amanah.',
    points: ['Usaha produktif santri dan alumni', 'Pelatihan keterampilan', 'Pengelolaan wakaf produktif'],
  },
  {
    id: 'pemberdayaan',
    title: 'Pemberdayaan Masyarakat',
    desc: 'Pengajian rutin, kajian keislaman, dan pembinaan masyarakat di Sonokembang dan sekitarnya — menguatkan ukhuwah, literasi keagamaan, dan gotong royong warga.',
    points: ['Pengajian dan kajian rutin', 'Pembinaan remaja dan keluarga', 'Kegiatan sosial kemasyarakatan'],
  },
  {
    id: 'kemanusiaan',
    title: 'Bantuan Kemanusiaan',
    desc: 'Penyaluran zakat, infak, sedekah, dan bantuan kemanusiaan bagi santri yatim/dhuafa, warga yang membutuhkan, serta respons cepat saat terjadi musibah di sekitar Gondanglegi dan Malang.',
    points: ['Santunan santri yatim dan dhuafa', 'Penyaluran zakat, infak, dan sedekah', 'Bantuan tanggap musibah'],
  },
];

function formatRupiah(n: number | null): string {
  if (n === null || n === undefined) return '—';
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
}

export default function ProgramPage() {
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  // Tab pilar — sama seperti tab unit di /unit: tiap tombol menampilkan
  // satu halaman konten, bukan bergeser ke bawah.
  const [activePillar, setActivePillar] = useState<string>('pendidikan');

  // Dukung tautan langsung dari Beranda seperti /program#ekonomi
  // (membuka pilar yang dimaksud).
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (PILLARS.some((p) => p.id === hash)) setActivePillar(hash);
  }, []);

  function selectPillar(id: string) {
    setActivePillar(id);
    window.history.replaceState(null, '', `#${id}`);
  }

  const pillar = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];

  useEffect(() => {
    fetchPrograms().then((p) => {
      setPrograms(p);
      setLoaded(true);
    });
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-emerald-800">Program Yayasan</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Empat pilar program Yayasan Darul Ilmi Sonokembang — pendidikan, ekonomi, pemberdayaan, dan kemanusiaan.
      </p>

      {/* Tab pilar */}
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Pilar program">
        {PILLARS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={activePillar === p.id}
            onClick={() => selectPillar(p.id)}
            className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
              activePillar === p.id
                ? 'border-emerald-800 bg-emerald-800 text-white'
                : 'border-emerald-800 bg-white text-emerald-800 hover:bg-emerald-800/10'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Detail pilar aktif */}
      <section className="mt-6 rounded-xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-extrabold text-emerald-800">{pillar.title}</h2>
        <p className="mt-3 leading-relaxed text-slate-700">{pillar.desc}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {pillar.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2 text-sm text-slate-700">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-xs font-bold text-white">
                ✓
              </span>
              {pt}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold text-emerald-800">Kampanye &amp; Proyek Aktif</h2>
        <p className="mt-2 text-slate-600">Kampanye dan proyek yang sedang berjalan dan membutuhkan dukungan Anda.</p>
        <div className="mt-6">
          {!loaded ? (
            <p className="text-slate-500">Memuat kampanye…</p>
          ) : programs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-emerald-800/30 bg-white p-8 text-center">
              <p className="font-semibold text-emerald-800">Belum ada kampanye aktif yang ditampilkan.</p>
              <p className="mt-1 text-sm text-slate-600">
                {isSupabaseConfigured
                  ? 'Panitia dapat menambahkan kampanye melalui dashboard Supabase (tabel programs, is_active = true).'
                  : 'Hubungkan Supabase terlebih dahulu (isi .env.local) lalu isi tabel programs.'}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {programs.map((pr) => {
                const pct =
                  pr.target_dana && pr.target_dana > 0
                    ? Math.min(100, Math.round(((pr.dana_terkumpul ?? 0) / pr.target_dana) * 100))
                    : null;
                return (
                  <article key={pr.id} className="rounded-xl border border-emerald-800/10 bg-white p-6 shadow-sm">
                    <span className="rounded-full bg-emerald-800 px-2.5 py-1 text-xs font-semibold text-white">
                      {pr.pilar}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-ink">{pr.judul}</h3>
                    {pr.deskripsi && <p className="mt-2 text-sm leading-relaxed text-slate-600">{pr.deskripsi}</p>}
                    <div className="mt-4 text-sm text-slate-700">
                      <p>
                        Terkumpul: <strong className="text-emerald-800">{formatRupiah(pr.dana_terkumpul)}</strong>
                        {' / '}Target: <strong>{formatRupiah(pr.target_dana)}</strong>
                      </p>
                      {pct !== null && (
                        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-emerald-800/10">
                          <div className="h-full rounded-full bg-gold-500" style={{ width: `${pct}%` }} />
                        </div>
                      )}
                      {pct !== null && <p className="mt-1 text-xs text-slate-500">{pct}% tercapai</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
