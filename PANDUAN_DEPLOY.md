# Panduan Deploy — Website YDIS ke Cloudflare Pages

> **PANDUAN SAJA — situs ini BELUM di-deploy.** Langkah-langkah di bawah ini
> dilakukan oleh Muhammad (atau atas persetujuannya) setelah data yang
> dibutuhkan dilengkapi. Jangan jalankan langkah GitHub/Cloudflare/Supabase
> tanpa persetujuan.

## Ringkasan arsitektur

```
GitHub repo (kode) ──push──▶ Cloudflare Pages (build statis, output out/)
                                └── custom domain ydis.assarqowi.ponpes.id
Supabase (database + Storage) ◀── dibaca langsung dari browser pengunjung
```

## 1. Supabase

Pilihan ada dua — putuskan dulu bersama Muhammad:

- **A. Pakai proyek lama** `website-pesantren-sirojul-ulum` (ref `prbnetgagviszdxqxlcw`, region Singapore) — satu proyek untuk situs pesantren + situs yayasan (tabel YDIS terpisah, tanpa bentrok nama).
- **B. Buat proyek Supabase baru** khusus YDIS.

Langkah (di Supabase Dashboard proyek yang dipilih):

1. SQL Editor → New query → tempel seluruh isi `supabase/supabase-setup.sql` → Run. (Idempotent; aman dijalankan ulang.)
2. SQL Editor → New query → tempel `supabase/seed-data.sql` → Run. (Hanya baris `[CONTOH]`; hapus setelah data asli diisi — lihat komentar di file itu.)
3. Storage → buat/cek bucket `ydis-assets` (publik) dan `ydis-documents` (privat) — dibuat otomatis oleh skrip SQL di atas.
4. Unggah media ke bucket `ydis-assets`: cover berita, logo mitra, foto pengurus, foto galeri. Salin URL publiknya ke kolom `*_url` di tabel terkait.
5. Settings → API → salin **Project URL** dan **anon public key** (bukan service_role).

## 2. GitHub — repo baru

1. Buat repositori baru (misalnya `website-yayasan-darul-ilmi-sonokembang`) di akun `hilalalifi`.
2. Push isi folder `website-ydis/` ke repo tersebut:
   ```bash
   cd website-ydis
   git init
   git add .
   git commit -m "Website Yayasan Darul Ilmi Sonokembang (YDIS) — v1"
   git branch -M main
   git remote add origin https://github.com/hilalalifi/website-yayasan-darul-ilmi-sonokembang.git
   git push -u origin main
   ```
3. Pastikan `.env.local` **tidak** ter-commit (sudah ada di `.gitignore`).

## 3. Cloudflare Pages

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → pilih repo di atas.
2. Pengaturan build:
   - **Framework preset:** `None` (atau `Next.js (Static HTML Export)`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Root directory:** `/` (bila repo berisi langsung folder website-ydis; sesuaikan bila repo berisi folder lain)
   - **Node.js version:** 20 (atau yang terbaru yang didukung Pages)
3. Environment variables (Settings → Environment variables, untuk Production dan Preview):
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon public key Supabase
4. Deploy → tunggu hingga selesai → cek URL `*.pages.dev` yang diberikan.

## 4. Custom domain `ydis.assarqowi.ponpes.id`

1. Di proyek Pages → Custom domains → Set up a custom domain → isi `ydis.assarqowi.ponpes.id` → Continue → Activate domain.
2. Karena domain induk `assarqowi.ponpes.id` sudah dikelola DNS-nya di Cloudflare (nameserver sudah di Cloudflare sejak migrasi pesantren), record DNS untuk subdomain `ydis` akan dibuatkan otomatis oleh Cloudflare Pages. Bila diminta manual: buat record **CNAME** `ydis` → `<nama-proyek>.pages.dev` (proxied).
3. Tunggu SSL aktif (biasanya beberapa menit), lalu verifikasi `https://ydis.assarqowi.ponpes.id` terbuka dan menampilkan situs.
4. (Opsional) Daftarkan properti baru di Google Search Console dan kirim `https://ydis.assarqowi.ponpes.id/sitemap.xml`.

## 5. Setelah live — checklist

- [ ] Beranda menampilkan aktivitas terbaru (bila sudah ada yang diterbitkan).
- [ ] Section Mitra muncul hanya bila ada mitra aktif; hilang bila kosong.
- [ ] Form pendaftaran, konfirmasi donasi, dan kemitraan berhasil tersimpan (cek di Supabase Table Editor).
- [ ] Hapus baris `[CONTOH]` dari seed setelah data asli diisi.
- [ ] Isi placeholder `[ISI DULU]` (rekening, SK, Akta, pengurus, QRIS, logo) — lihat `DATA_YANG_DIBUTUHKAN.md` — lalu deploy ulang.
- [ ] Uji tampilan di HP sungguhan (browser cloud tidak bisa memastikan tampilan mobile).

## Rollback

Bila deploy bermasalah: Cloudflare Pages → Deployments → pilih deployment sebelumnya → Rollback. Kode lama tetap ada di GitHub (riwayat commit).
