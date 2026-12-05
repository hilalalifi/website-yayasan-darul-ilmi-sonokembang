'use client';

import { useState } from 'react';
import { SITE, UNITS } from '@/lib/site';

// Pendaftaran (PSB) kini ditangani situs pesantren — tombol di bawah
// mengarah ke formulir PSB di sana.
const PSB_URL = 'https://assarqowi.ponpes.id/#psb';

const UNIT_DETAILS: Record<string, { title: string; desc: string; points: string[]; external?: { label: string; href: string } }> = {
  pesantren: {
    title: 'Pondok Pesantren Sirojul Ulum As-Sarqowi',
    desc: 'Pesantren yang berdiri 4 Januari 2002 atas rintisan KH. Chofi. Santri belajar kitab kuning, menghafal Al-Qur’an, dan dibina akhlaknya dalam kehidupan berasrama. Kajian sore 15.30–17.00 WIB dan malam 19.00–20.00 WIB.',
    points: ['Kitab kuning & tahfidz', 'Kajian sore dan malam', 'Pembinaan akhlak berasrama'],
    external: { label: 'Kunjungi Website Pesantren', href: SITE.pesantrenUrl },
  },
  'sekolah-formal': {
    title: 'Sekolah Formal — SMP PGRI AS SARQOWI & MA',
    desc: 'Pendidikan formal di bawah naungan yayasan, memadukan kurikulum nasional dengan pembinaan keislaman pesantren. SMP PGRI AS SARQOWI berada di Gondanglegi, Malang.',
    points: ['SMP PGRI AS SARQOWI', 'Madrasah Aliyah (MA)'],
    external: { label: 'Kunjungi Website SMP', href: SITE.smpUrl },
  },
  tpq: {
    title: 'TPQ Raudlatul Ulum',
    desc: 'Taman Pendidikan Al-Qur’an untuk anak-anak: belajar membaca Al-Qur’an, tajwid, dan dasar-dasar keislaman. Berdiri 15 Februari 2004, belajar sore 15.30–17.00 WIB, dipimpin Ibu Nyai Masruroh.',
    points: ['Belajar membaca Al-Qur’an', 'Tajwid & dasar keislaman', 'Belajar sore 15.30–17.00 WIB'],
  },
  'madrasah-diniyah': {
    title: 'Madrasah Diniyah',
    desc: 'Pendidikan diniyah bagi santri dan masyarakat: ilmu agama dasar hingga menengah — fikih, akidah, akhlak, dan bahasa Arab — sebagai bekal beragama yang benar.',
    points: ['Fikih & akidah', 'Akhlak & bahasa Arab', 'Kelas sore/malam'],
  },
};

export default function UnitPage() {
  const [activeUnit, setActiveUnit] = useState<string>('pesantren');

  const detail = UNIT_DETAILS[activeUnit];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-emerald-800">Unit Kegiatan</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Empat unit operasional Yayasan Darul Ilmi Sonokembang — pilih unit untuk melihat rinciannya, lalu daftar
        sebagai calon santri/siswa baru melalui tombol pendaftaran di bawah.
      </p>

      {/* Tab unit */}
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Unit kegiatan">
        {UNITS.map((u) => (
          <button
            key={u.id}
            type="button"
            role="tab"
            aria-selected={activeUnit === u.id}
            onClick={() => setActiveUnit(u.id)}
            className={`rounded-full border-2 px-4 py-2 text-sm font-bold transition ${
              activeUnit === u.id
                ? 'border-emerald-800 bg-emerald-800 text-white'
                : 'border-emerald-800 bg-white text-emerald-800 hover:bg-emerald-800/10'
            }`}
          >
            {u.label}
          </button>
        ))}
      </div>

      {/* Detail unit aktif */}
      <section className="mt-6 rounded-xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-extrabold text-emerald-800">{detail.title}</h2>
        <p className="mt-3 leading-relaxed text-slate-700">{detail.desc}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3">
          {detail.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2 text-sm text-slate-700">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-xs font-bold text-white">
                ✓
              </span>
              {pt}
            </li>
          ))}
        </ul>
        {detail.external && (
          <a
            href={detail.external.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-900"
          >
            {detail.external.label} →
          </a>
        )}
      </section>

      {/* Ajakan mendaftar — satu tombol menuju formulir PSB di situs pesantren */}
      <section className="mt-10 rounded-xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-extrabold text-emerald-800">Pendaftaran Calon Santri / Siswa Baru</h2>
        <p className="mt-2 text-sm text-slate-600">
          Pendaftaran santri/siswa baru dilakukan melalui situs Pondok Pesantren Sirojul Ulum As-Sarqowi.
        </p>
        <a
          href={PSB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-lg bg-gold-500 px-7 py-3 font-bold text-white shadow transition hover:bg-gold-600"
        >
          Daftar Sekarang →
        </a>
      </section>
    </div>
  );
}
