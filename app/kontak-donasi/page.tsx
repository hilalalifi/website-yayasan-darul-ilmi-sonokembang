'use client';

import { useState } from 'react';
import { insertDonation, insertPartnershipInquiry, isSupabaseConfigured } from '@/lib/supabase';
import type { DonationInput, PartnershipInquiryInput } from '@/lib/types';
import { SITE } from '@/lib/site';

const REKENING_KNOWN = false; // true hanya bila nomor rekening resmi sudah dikonfirmasi pengurus.

function QrisImage() {
  const [hasImage, setHasImage] = useState(true);
  if (!hasImage) {
    return (
      <div className="flex h-48 w-48 items-center justify-center rounded-lg border-2 border-dashed border-gold-500/70 bg-cream p-4 text-center text-sm font-semibold text-slate-600">
        {SITE.placeholders.qris}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/images/qris.jpg" alt="Kode QRIS Yayasan Darul Ilmi Sonokembang" className="h-48 w-48 rounded-lg object-contain" onError={() => setHasImage(false)} />
  );
}

const EMPTY_DONATION: DonationInput = {
  nama_donatur: '',
  nominal: 0,
  metode: 'Transfer Bank',
  tanggal_transfer: '',
  catatan: '',
  no_wa: '',
};

const EMPTY_INQUIRY: PartnershipInquiryInput = {
  nama: '',
  instansi: '',
  no_wa: '',
  email: '',
  jenis_kemitraan: 'Kemitraan Program',
  pesan: '',
};

export default function KontakDonasiPage() {
  const [copied, setCopied] = useState(false);
  const [donation, setDonation] = useState<DonationInput>(EMPTY_DONATION);
  const [donationStatus, setDonationStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [donationSubmitting, setDonationSubmitting] = useState(false);
  const [inquiry, setInquiry] = useState<PartnershipInquiryInput>(EMPTY_INQUIRY);
  const [inquiryStatus, setInquiryStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [inquirySubmitting, setInquirySubmitting] = useState(false);

  async function copyRekening() {
    if (!REKENING_KNOWN) return;
    // Nomor rekening asli dimasukkan di sini setelah dikonfirmasi pengurus.
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  async function handleDonation(e: React.FormEvent) {
    e.preventDefault();
    setDonationStatus(null);
    setDonationSubmitting(true);
    const result = await insertDonation({ ...donation, nominal: Number(donation.nominal) || 0 });
    setDonationStatus(result);
    setDonationSubmitting(false);
    if (result.ok) setDonation(EMPTY_DONATION);
  }

  async function handleInquiry(e: React.FormEvent) {
    e.preventDefault();
    setInquiryStatus(null);
    setInquirySubmitting(true);
    const result = await insertPartnershipInquiry(inquiry);
    setInquiryStatus(result);
    setInquirySubmitting(false);
    if (result.ok) setInquiry(EMPTY_INQUIRY);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-emerald-800">Kontak &amp; Donasi</h1>
      <p className="mt-2 max-w-3xl text-slate-600">
        Salurkan donasi Anda, konfirmasikan transfer, atau ajukan kemitraan dengan Yayasan Darul Ilmi Sonokembang.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {/* ===== Kolom Donasi ===== */}
        <div className="space-y-6">
          <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-extrabold text-emerald-800">Donasi</h2>
            <p className="mt-2 text-sm text-slate-600">
              Donasi disalurkan untuk pendidikan santri, operasional pesantren, dan program kemanusiaan yayasan.
            </p>

            <div className="mt-5 rounded-lg border-2 border-dashed border-gold-500/70 bg-cream p-5">
              <h3 className="font-bold text-ink">Rekening Resmi</h3>
              <p className="mt-1 text-sm text-slate-600">Atas nama: Yayasan Darul Ilmi Sonokembang</p>
              <p className="mt-2 font-mono text-sm font-semibold text-ink">{SITE.placeholders.rekening}</p>
              <button
                type="button"
                onClick={copyRekening}
                disabled={!REKENING_KNOWN}
                className="mt-4 rounded-lg bg-emerald-800 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? '✓ Nomor disalin' : 'Salin Nomor Rekening'}
              </button>
              {!REKENING_KNOWN && (
                <p className="mt-2 text-xs text-slate-500">
                  Tombol salin akan aktif setelah nomor rekening resmi dikonfirmasi pengurus.
                </p>
              )}
            </div>

            <div className="mt-6">
              <h3 className="font-bold text-ink">QRIS</h3>
              <p className="mt-1 text-sm text-slate-600">Pindai kode QRIS di bawah ini untuk berdonasi.</p>
              <div className="mt-3">
                <QrisImage />
              </div>
            </div>
          </section>

          <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-emerald-800">Konfirmasi Donasi</h2>
            <p className="mt-2 text-sm text-slate-600">
              Sudah transfer? Isi formulir ini agar donasi Anda tercatat dan dapat kami konfirmasi.
            </p>
            {!isSupabaseConfigured && (
              <div className="mt-4 rounded-lg border border-amber-500/60 bg-amber-50 p-4 text-sm text-amber-800">
                <strong>Konfigurasi belum lengkap:</strong> Supabase belum dihubungkan, sehingga konfirmasi belum
                dapat disimpan. Silakan konfirmasi via WhatsApp{' '}
                <a href={`https://wa.me/${SITE.waNumber}`} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                  {SITE.waDisplay}
                </a>
                .
              </div>
            )}
            <form onSubmit={handleDonation} className="mt-5 grid gap-4">
              <div>
                <label htmlFor="nama_donatur" className="block text-sm font-bold text-ink">Nama Donatur *</label>
                <input id="nama_donatur" required value={donation.nama_donatur} onChange={(e) => setDonation({ ...donation, nama_donatur: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nominal" className="block text-sm font-bold text-ink">Nominal (Rp) *</label>
                  <input id="nominal" type="number" min={1} required value={donation.nominal || ''} onChange={(e) => setDonation({ ...donation, nominal: Number(e.target.value) })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
                </div>
                <div>
                  <label htmlFor="metode" className="block text-sm font-bold text-ink">Metode / Bank *</label>
                  <select id="metode" required value={donation.metode} onChange={(e) => setDonation({ ...donation, metode: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800">
                    <option value="Transfer Bank">Transfer Bank</option>
                    <option value="QRIS">QRIS</option>
                    <option value="Tunai">Tunai</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="tanggal_transfer" className="block text-sm font-bold text-ink">Tanggal Transfer *</label>
                <input id="tanggal_transfer" type="date" required value={donation.tanggal_transfer} onChange={(e) => setDonation({ ...donation, tanggal_transfer: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
              </div>
              <div>
                <label htmlFor="donasi_no_wa" className="block text-sm font-bold text-ink">No. WhatsApp (opsional)</label>
                <input id="donasi_no_wa" inputMode="tel" placeholder="08xxxxxxxxxx" value={donation.no_wa ?? ''} onChange={(e) => setDonation({ ...donation, no_wa: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
              </div>
              <div>
                <label htmlFor="catatan" className="block text-sm font-bold text-ink">Catatan (opsional)</label>
                <textarea id="catatan" rows={2} placeholder="Misalnya: untuk santri yatim" value={donation.catatan ?? ''} onChange={(e) => setDonation({ ...donation, catatan: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
              </div>
              {donationStatus && (
                <div className={`rounded-lg p-4 text-sm font-semibold ${donationStatus.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`} role="status">
                  {donationStatus.message}
                </div>
              )}
              <button type="submit" disabled={donationSubmitting} className="rounded-lg bg-gold-500 px-7 py-3 font-bold text-white shadow transition hover:bg-gold-600 disabled:opacity-60">
                {donationSubmitting ? 'Mengirim…' : 'Kirim Konfirmasi Donasi'}
              </button>
            </form>
          </section>
        </div>

        {/* ===== Kolom Kontak & Kemitraan (#mitra) ===== */}
        <div id="mitra" className="scroll-mt-24 space-y-6">
          <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-extrabold text-emerald-800">Kontak &amp; Kemitraan</h2>
            <address className="mt-4 text-sm not-italic leading-relaxed text-slate-700">
              <strong className="text-ink">Sekretariat Yayasan Darul Ilmi Sonokembang</strong>
              <br />
              {SITE.address}
              <br />
              {SITE.waLabel}:{' '}
              <a href={`https://wa.me/${SITE.waNumber}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-800 underline">
                {SITE.waDisplay}
              </a>
              <br />
              Website pesantren:{' '}
              <a href={SITE.pesantrenUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-800 underline">
                assarqowi.ponpes.id
              </a>
            </address>
            <p className="mt-2 text-xs text-slate-500">{SITE.placeholders.humasWa}</p>
            <a
              href={`https://wa.me/${SITE.waNumber}?text=${encodeURIComponent('Assalamu’alaikum, saya ingin bertanya tentang kemitraan dengan Yayasan Darul Ilmi Sonokembang.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1EBE5D]"
            >
              Chat WhatsApp Humas
            </a>
            <div className="mt-5 overflow-hidden rounded-lg border border-emerald-800/10">
              <iframe
                title="Peta lokasi Yayasan Darul Ilmi Sonokembang"
                src={SITE.mapsEmbed}
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-2 text-sm">
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-800 underline">
                Buka di Google Maps →
              </a>
            </p>
          </section>

          <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-emerald-800">Pengajuan Kemitraan / Pesan</h2>
            <p className="mt-2 text-sm text-slate-600">
              Lembaga, komunitas, atau perusahaan yang ingin bermitra — silakan ajukan melalui formulir ini.
            </p>
            {!isSupabaseConfigured && (
              <div className="mt-4 rounded-lg border border-amber-500/60 bg-amber-50 p-4 text-sm text-amber-800">
                <strong>Konfigurasi belum lengkap:</strong> Supabase belum dihubungkan, sehingga pesan belum dapat
                disimpan. Silakan hubungi kami via WhatsApp{' '}
                <a href={`https://wa.me/${SITE.waNumber}`} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                  {SITE.waDisplay}
                </a>
                .
              </div>
            )}
            <form onSubmit={handleInquiry} className="mt-5 grid gap-4">
              <div>
                <label htmlFor="mitra_nama" className="block text-sm font-bold text-ink">Nama *</label>
                <input id="mitra_nama" required value={inquiry.nama} onChange={(e) => setInquiry({ ...inquiry, nama: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
              </div>
              <div>
                <label htmlFor="mitra_instansi" className="block text-sm font-bold text-ink">Instansi / Lembaga</label>
                <input id="mitra_instansi" value={inquiry.instansi ?? ''} onChange={(e) => setInquiry({ ...inquiry, instansi: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="mitra_no_wa" className="block text-sm font-bold text-ink">No. WhatsApp *</label>
                  <input id="mitra_no_wa" required inputMode="tel" placeholder="08xxxxxxxxxx" value={inquiry.no_wa} onChange={(e) => setInquiry({ ...inquiry, no_wa: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
                </div>
                <div>
                  <label htmlFor="mitra_email" className="block text-sm font-bold text-ink">Email</label>
                  <input id="mitra_email" type="email" value={inquiry.email ?? ''} onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
                </div>
              </div>
              <div>
                <label htmlFor="jenis_kemitraan" className="block text-sm font-bold text-ink">Jenis Kemitraan *</label>
                <select id="jenis_kemitraan" required value={inquiry.jenis_kemitraan} onChange={(e) => setInquiry({ ...inquiry, jenis_kemitraan: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800">
                  <option value="Kemitraan Program">Kemitraan Program</option>
                  <option value="Donasi / CSR">Donasi / CSR</option>
                  <option value="Beasiswa Santri">Beasiswa Santri</option>
                  <option value="Wakaf">Wakaf</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
              <div>
                <label htmlFor="mitra_pesan" className="block text-sm font-bold text-ink">Pesan *</label>
                <textarea id="mitra_pesan" required rows={4} value={inquiry.pesan} onChange={(e) => setInquiry({ ...inquiry, pesan: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-800 focus:outline-none focus:ring-1 focus:ring-emerald-800" />
              </div>
              {inquiryStatus && (
                <div className={`rounded-lg p-4 text-sm font-semibold ${inquiryStatus.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`} role="status">
                  {inquiryStatus.message}
                </div>
              )}
              <button type="submit" disabled={inquirySubmitting} className="rounded-lg bg-emerald-800 px-7 py-3 font-bold text-white shadow transition hover:bg-emerald-900 disabled:opacity-60">
                {inquirySubmitting ? 'Mengirim…' : 'Kirim Pesan / Pengajuan'}
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
