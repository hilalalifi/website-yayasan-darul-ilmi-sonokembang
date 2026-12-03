'use client';

import { useState } from 'react';
import { insertRegistration, isSupabaseConfigured } from '@/lib/supabase';
import { SITE, UNITS, UNIT_LABELS } from '@/lib/site';
import type { RegistrationInput } from '@/lib/types';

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

const EMPTY_FORM: RegistrationInput = {
  nama_lengkap: '',
  tempat_lahir: '',
  tanggal_lahir: '',
  jenis_kelamin: 'Laki-laki',
  unit_pilihan: 'pesantren',
  nama_orang_tua: '',
  no_wa: '',
  alamat: '',
};

export default function UnitPage() {
  const [activeUnit, setActiveUnit] = useState<string>('pesantren');
  const [form, setForm] = useState<RegistrationInput>(EMPTY_FORM);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const detail = UNIT_DETAILS[activeUnit];

  function setField<K extends keyof RegistrationInput>(key: K, value: RegistrationInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);
    const result = await insertRegistration(form);
    setStatus(result);
    setSubmitting(false);
    if (result.ok) setForm(EMPTY_FORM);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-emerald-800">Unit Kegiatan</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Empat unit operasional Yayasan Darul Ilmi Sonokembang — pilih unit untuk melihat rinciannya, lalu daftar
        sebagai calon santri/siswa baru melalui formulir di bawah.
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

      {/* Formulir pendaftaran */}
      <section className="mt-10 rounded-xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-extrabold text-emerald-800">Pendaftaran Calon Santri / Siswa Baru</h2>
        <p className="mt-2 text-sm text-slate-600">
          Isi formulir di bawah ini. Data Anda tersimpan aman di database yayasan dan hanya dapat dibaca panitia —
          tidak ditampilkan di situs.
        </p>
        {!isSupabaseConfigured && (
          <div className="mt-4 rounded-lg border border-amber-500/60 bg-amber-50 p-4 text-sm text-amber-800">
            <strong>Konfigurasi belum lengkap:</strong> Supabase belum dihubungkan (env{' '}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> / <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> belum diisi), sehingga
            formulir belum dapat menyimpan data. Silakan hubungi panitia melalui WhatsApp{' '}
            <a href={`https://wa.me/${SITE.waNumber}`} target="_blank" rel="noopener noreferrer" className="font-bold underline">
              {SITE.waDisplay}
            </a>
            .
          </div>
        )}
        <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="nama_lengkap" className="block text-sm font-bold text-ink">Nama Lengkap *</label>
            <input id="nama_lengkap" required value={form.nama_lengkap} onChange={(e) => setField('nama_lengkap', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
          </div>
          <div>
            <label htmlFor="tempat_lahir" className="block text-sm font-bold text-ink">Tempat Lahir *</label>
            <input id="tempat_lahir" required value={form.tempat_lahir} onChange={(e) => setField('tempat_lahir', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
          </div>
          <div>
            <label htmlFor="tanggal_lahir" className="block text-sm font-bold text-ink">Tanggal Lahir *</label>
            <input id="tanggal_lahir" type="date" required value={form.tanggal_lahir} onChange={(e) => setField('tanggal_lahir', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
          </div>
          <div>
            <label htmlFor="jenis_kelamin" className="block text-sm font-bold text-ink">Jenis Kelamin *</label>
            <select id="jenis_kelamin" required value={form.jenis_kelamin} onChange={(e) => setField('jenis_kelamin', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800">
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          <div>
            <label htmlFor="unit_pilihan" className="block text-sm font-bold text-ink">Unit Pilihan *</label>
            <select id="unit_pilihan" required value={form.unit_pilihan} onChange={(e) => setField('unit_pilihan', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800">
              {UNITS.map((u) => (
                <option key={u.id} value={u.id}>{UNIT_LABELS[u.id]}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="nama_orang_tua" className="block text-sm font-bold text-ink">Nama Orang Tua / Wali *</label>
            <input id="nama_orang_tua" required value={form.nama_orang_tua} onChange={(e) => setField('nama_orang_tua', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
          </div>
          <div>
            <label htmlFor="no_wa" className="block text-sm font-bold text-ink">No. WhatsApp *</label>
            <input id="no_wa" required inputMode="tel" placeholder="08xxxxxxxxxx" value={form.no_wa} onChange={(e) => setField('no_wa', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="alamat" className="block text-sm font-bold text-ink">Alamat Lengkap *</label>
            <textarea id="alamat" required rows={3} value={form.alamat} onChange={(e) => setField('alamat', e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
          </div>
          {status && (
            <div className={`sm:col-span-2 rounded-lg p-4 text-sm font-semibold ${status.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`} role="status">
              {status.message}
            </div>
          )}
          <div className="sm:col-span-2">
            <button type="submit" disabled={submitting} className="rounded-lg bg-gold-500 px-7 py-3 font-bold text-white shadow transition hover:bg-gold-600 disabled:opacity-60">
              {submitting ? 'Mengirim…' : 'Kirim Pendaftaran'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
