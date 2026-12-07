'use client';

import { useEffect, useState } from 'react';
import { fetchStaff, isSupabaseConfigured } from '@/lib/supabase';
import type { Staff } from '@/lib/types';
import { SITE } from '@/lib/site';

const TABS = [
  { id: 'tentang', label: 'Tentang Kami' },
  { id: 'visi-misi', label: 'Visi & Misi' },
  { id: 'legalitas', label: 'Legalitas' },
  { id: 'pengurus', label: 'Struktur Pengurus' },
];

function StaffGrid() {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetchStaff().then((s) => {
      setStaff(s);
      setLoaded(true);
    });
  }, []);

  if (!loaded) return <p className="text-slate-500">Memuat data pengurus…</p>;

  if (staff.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-emerald-800/30 bg-white p-8 text-center">
        <p className="font-semibold text-emerald-800">Struktur pengurus sedang dilengkapi.</p>
        <p className="mt-1 text-sm text-slate-600">
          {isSupabaseConfigured
            ? 'Data pengurus akan tampil setelah diisi panitia melalui dashboard Supabase (tabel staff, is_active = true).'
            : 'Data pengurus akan tampil setelah Supabase dihubungkan dan tabel staff diisi panitia.'}
        </p>
      </div>
    );
  }

  // Kelompokkan sesuai struktur yayasan — Pengawas di posisi paling atas,
  // lalu Pembina, lalu Pengurus (permintaan 7 Des 2026).
  // Baris tanpa kelompok (data lama) ditampilkan di bawah Pengurus.
  const ORDER = ['Pengawas', 'Pembina', 'Pengurus'];
  const groups = ORDER.map((kelompok) => ({
    kelompok,
    members: staff.filter((s) => (s.kelompok ?? 'Pengurus') === kelompok),
  })).filter((g) => g.members.length > 0);

  return (
    <div className="space-y-10">
      {groups.map((g) => (
        <div key={g.kelompok}>
          <h3 className="text-xl font-extrabold text-emerald-800">{g.kelompok}</h3>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {g.members.map((s) => (
              <div key={s.id} className="rounded-xl border border-emerald-800/10 bg-white p-6 text-center shadow-sm">
                {s.foto_url ? (
                  // Foto bundar berbingkai emas (seperti kartu pengurus situs pesantren).
                  // object-top menjaga kepala tetap terlihat di dalam lingkaran.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.foto_url} alt={s.nama} className="mx-auto h-40 w-40 rounded-full object-cover object-top ring-4 ring-gold-500" loading="lazy" />
                ) : (
                  <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-emerald-800 text-4xl font-extrabold text-white ring-4 ring-gold-500">
                    {s.nama.charAt(0)}
                  </div>
                )}
                <h3 className="mt-4 text-xl font-extrabold text-ink">{s.nama}</h3>
                <p className="mt-1 text-sm font-bold text-gold-600">{s.jabatan}</p>
                <p className="mt-2 text-sm text-slate-500">{(s.kelompok ?? 'Pengurus') + ' Yayasan'}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProfilPage() {
  // Tab sub-bagian — sama seperti tab unit di /unit: tiap tombol menampilkan
  // satu halaman konten, bukan bergeser ke bawah.
  const [activeTab, setActiveTab] = useState<string>('tentang');

  // Dukung tautan langsung seperti /profil#legalitas (membuka tab yang dimaksud).
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (TABS.some((t) => t.id === hash)) setActiveTab(hash);
  }, []);

  function selectTab(id: string) {
    setActiveTab(id);
    window.history.replaceState(null, '', `#${id}`);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-emerald-800">Profil Yayasan</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Mengenal Yayasan Darul Ilmi Sonokembang — sejarah, visi dan misi, legalitas, serta para pengurusnya.
      </p>

      {/* Tab sub-bagian */}
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Sub-bagian profil">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            onClick={() => selectTab(t.id)}
            className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
              activeTab === t.id
                ? 'border-emerald-800 bg-emerald-800 text-white'
                : 'border-emerald-800 bg-white text-emerald-800 hover:bg-emerald-800/10'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'tentang' && (
        <section className="mt-6 rounded-xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-emerald-800">Tentang Kami</h2>
          <div className="mt-4 space-y-4 leading-relaxed text-slate-700">
            <p>
              Yayasan Darul Ilmi Sonokembang (YDIS) adalah lembaga nirlaba yang berdiri pada tahun{' '}
              {SITE.foundedYear} di Dusun Sonokembang, Desa Sepanjang, Kecamatan Gondanglegi, Kabupaten Malang.
              Yayasan ini menaungi Pondok Pesantren Sirojul Ulum As-Sarqowi — pesantren yang telah berdiri lebih
              dahulu, pada 4 Januari 2002, atas rintisan KH. Chofi — beserta unit-unit pendidikan di bawahnya:
              sekolah formal, TPQ Raudlatul Ulum, dan Madrasah Diniyah.
            </p>
            <p>
              Nama “Darul Ilmi” berarti “rumah ilmu”. Yayasan ini hadir sebagai wadah legal dan manajerial bagi
              kegiatan dakwah dan pendidikan pesantren: mengelola pendidikan keagamaan, pemberdayaan masyarakat,
              pengembangan ekonomi umat, serta bantuan kemanusiaan — semuanya berpusat di Sonokembang.
            </p>
            <p>
              Seluruh kegiatan yayasan dijalankan secara swadaya dan gotong royong bersama masyarakat, para alumni,
              dan para donatur yang peduli pada pendidikan pesantren.
            </p>
          </div>
        </section>
      )}

      {activeTab === 'visi-misi' && (
        <section className="mt-6 rounded-xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-emerald-800">Visi &amp; Misi</h2>
          <h3 className="mt-5 text-lg font-bold text-ink">Visi</h3>
          <blockquote className="mt-2 rounded-lg border-l-4 border-gold-500 bg-cream p-4 text-lg font-semibold leading-relaxed text-emerald-800">
            “Terwujudnya generasi yang berilmu, berakhlak Qur&rsquo;ani, dan mandiri, yang bermanfaat bagi umat dan
            bangsa.”
          </blockquote>
          <p className="mt-3 text-sm text-slate-500">
            [ISI DULU: rumusan visi resmi yayasan — teks di atas adalah rumusan kerja dari tagline situs; mohon
            dikonfirmasi/diganti dengan rumusan resmi pengurus.]
          </p>
          <h3 className="mt-6 text-lg font-bold text-ink">Misi</h3>
          <ul className="mt-2 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
            <li>Menyelenggarakan pendidikan keagamaan yang berkualitas di pesantren, TPQ, dan Madrasah Diniyah.</li>
            <li>Membina akhlak Qur&rsquo;ani santri dan masyarakat melalui kajian dan pembinaan berkelanjutan.</li>
            <li>Memberdayakan masyarakat Sonokembang dan sekitarnya secara sosial dan ekonomi.</li>
            <li>Mengelola amanah donasi, wakaf, dan kemitraan secara transparan dan akuntabel.</li>
          </ul>
          <p className="mt-3 text-sm text-slate-500">
            [ISI DULU: rumusan misi resmi yayasan — butir di atas adalah rumusan kerja; mohon dikonfirmasi/diganti
            dengan rumusan resmi pengurus.]
          </p>
        </section>
      )}

      {activeTab === 'legalitas' && (
        <section className="mt-6 rounded-xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-emerald-800">Legalitas</h2>
          <p className="mt-3 text-slate-700">
            Yayasan Darul Ilmi Sonokembang adalah badan hukum yayasan yang terdaftar sesuai peraturan
            perundang-undangan yang berlaku.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-800/20 bg-white p-5">
              <h3 className="font-bold text-ink">SK Kemenkumham</h3>
              <p className="mt-2 font-mono text-sm text-slate-700">{SITE.skKemenkumham}</p>
            </div>
            <div className="rounded-lg border-2 border-dashed border-gold-500/70 bg-cream p-5">
              <h3 className="font-bold text-ink">Akta Notaris</h3>
              <p className="mt-2 font-mono text-sm text-slate-700">{SITE.placeholders.aktaNotaris}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Nomor Akta Notaris akan ditampilkan di sini setelah dikonfirmasi oleh pengurus yayasan.
          </p>
        </section>
      )}

      {activeTab === 'pengurus' && (
        <section className="mt-6">
          <h2 className="text-2xl font-extrabold text-emerald-800">Struktur Pengurus</h2>
          <p className="mt-2 text-slate-600">
            Para pengurus Yayasan Darul Ilmi Sonokembang yang mengemban amanah mengelola yayasan dan unit-unitnya.
          </p>
          <div className="mt-6">
            <StaffGrid />
          </div>
        </section>
      )}
    </div>
  );
}
