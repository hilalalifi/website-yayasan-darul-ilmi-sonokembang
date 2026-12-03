# Data yang Dibutuhkan — Website YDIS

Daftar semua placeholder **`[ISI DULU]`** di situs ini. Tidak ada satu pun yang
boleh diisi dengan karangan — isi hanya dari dokumen/sumber resmi yayasan,
lalu deploy ulang.

| # | Data | Lokasi di situs / kode | Status |
|---|------|------------------------|--------|
| 1 | Nomor SK Kemenkumham yayasan | `/profil` → Legalitas; `lib/site.ts` (`SITE.skKemenkumham`) | ✅ Terisi 3 Des 2026: AHU-0003482.AH.01.04.Tahun 2026 (dari Struktur_Yayasan.docx) |
| 2 | Nomor Akta Notaris pendirian yayasan | `/profil` → Legalitas; `lib/site.ts` (`placeholders.aktaNotaris`) | [ISI DULU] |
| 3 | Nama & jabatan seluruh pengurus (beserta foto) | `/profil` → Struktur Pengurus; tabel Supabase `staff` | ✅ Nama & jabatan terisi 3 Des 2026 (7 pengurus, dari Struktur_Yayasan.docx); foto pengurus masih [ISI DULU] |
| 4 | Bank + nomor rekening resmi atas nama Yayasan Darul Ilmi Sonokembang | `/kontak-donasi` → kartu rekening; `lib/site.ts` (`placeholders.rekening`) + konstanta `REKENING_KNOWN` di `app/kontak-donasi/page.tsx` (ubah ke `true` + isi nomor di fungsi `copyRekening` setelah dikonfirmasi) | [ISI DULU] |
| 5 | Gambar kode QRIS resmi | File `public/images/qris.jpg` (lalu deploy ulang) | [ISI DULU] |
| 6 | Nomor WhatsApp Humas YDIS | `lib/site.ts` (`placeholders.humasWa`); saat ini tombol WA memakai nomor pesantren 0823-3535-6582 dengan label "WhatsApp Yayasan/Pesantren" | [ISI DULU — konfirmasi ke pengurus] |
| 7 | Logo resmi yayasan | `components/Logo.tsx` memakai logo resmi dari bucket Supabase `ydis-assets/logo-ydis.png` | ✅ Terisi 3 Des 2026 (logo_YDIS.png dari Muhammad) |
| 8 | Foto hero Beranda | File `public/images/hero.jpg` (opsional; tanpa file, hero memakai gradasi emerald + pola SVG) | [ISI DULU] |
| 9 | Rumusan Visi & Misi resmi yayasan | `/profil` → Visi & Misi (teks saat ini rumusan kerja dari tagline situs, ditandai [ISI DULU]) | [ISI DULU — konfirmasi pengurus] |
| 10 | Foto galeri & cover berita asli | Tabel Supabase `galleries` / `activities` + bucket `ydis-assets` (bukan dari internet/stock) | [ISI DULU] |
| 11 | Data mitra (nama + logo) | Tabel Supabase `partners` (bila kosong, section Mitra di Beranda otomatis disembunyikan) | [ISI DULU] |
| 12 | Kampanye/proyek aktif + target dana | Tabel Supabase `programs` | [ISI DULU] |
| 13 | Biaya pendaftaran / rincian PSB | **Tidak ditampilkan di situs** — bila ada, putuskan dulu apakah ditampilkan; jangan dikarang | [ISI DULU] |
| 14 | Struktur pengurus lengkap & jadwal detail unit | Struktur pengurus ✅ terisi 3 Des 2026 (7 pengurus); jadwal detail unit masih **tidak ditampilkan** — belum ada datanya; jangan dikarang | ✅ Sebagian (pengurus terisi) |

## Data yang SUDAH dipakai (terverifikasi dari sumber yang ada)

- Nama yayasan, tahun berdiri 2015; pesantren berdiri 4 Jan 2002 oleh KH. Chofi.
- Alamat: Dusun Sonokembang RT 01 RW 04, Sepanjang, Gondanglegi, Kab. Malang 65174.
- WA pesantren 0823-3535-6582; YouTube @darulilmi_sonokembang; IG & TikTok @ppsirojululumassarqowi.
- Website pesantren https://assarqowi.ponpes.id; Maps https://maps.app.goo.gl/ptZVmnf5JmqXrCyy9.
- Unit: Pesantren, Sekolah Formal (SMP PGRI AS SARQOWI + MA), TPQ Raudlatul Ulum (berdiri 15 Feb 2004, Kepala TPQ Ibu Nyai Masruroh, belajar 15.30–17.00 WIB), Madrasah Diniyah.
- Kajian pesantren sore 15.30–17.00 & malam 19.00–20.00 WIB.
- Logo resmi yayasan (logo_YDIS.png, emblem bundar navy) — dipakai di navbar, footer, dan favicon lewat bucket Supabase `ydis-assets/logo-ydis.png` (3 Des 2026).
- SK Kemenkumham: AHU-0003482.AH.01.04.Tahun 2026 (dari Struktur_Yayasan.docx, 3 Des 2026).
- Struktur pengurus (dari Struktur_Yayasan.docx, 3 Des 2026; ejaan "Syarifuddin" dikonfirmasi Muhammad 3 Des 2026 — dokumen tertulis "Syaifuddin"): Pembina — Chofi (Ketua), Faisol (Anggota), Nila Nur Kumala (Anggota); Pengurus — Muhammad Hilal (Ketua), Muhammad Al Barizi Syarifuddin (Sekretaris), Dina Maria Munika (Bendahara); Pengawas — Masud (Ketua).
