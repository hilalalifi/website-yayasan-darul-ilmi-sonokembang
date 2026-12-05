# Website Yayasan Darul Ilmi Sonokembang (YDIS)

Website resmi Yayasan Darul Ilmi Sonokembang — `https://ydis.assarqowi.ponpes.id`.

Next.js (App Router) + TypeScript + Tailwind CSS, **static export** untuk Cloudflare Pages, terintegrasi Supabase (PostgreSQL + Storage).

## Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS 3, mobile-first |
| Font | Plus Jakarta Sans (teks) + Amiri (kutipan Arab), via `next/font/google` |
| Backend | Supabase (`@supabase/supabase-js`) — dibaca dari client component |
| Deploy | Static export (`output: 'export'`) → folder `out/` → Cloudflare Pages |

### Mengapa static export (tanpa `@cloudflare/next-on-pages`)?

Situs ini tidak memakai Server Actions, Route Handlers, atau fitur server Next.js lainnya. Semua data Supabase dibaca dari **client component** (`lib/supabase.ts`) memakai anon key, dan semua form melakukan INSERT langsung dari browser. Karena itu situs dapat di-build menjadi HTML statis murni (`next.config.mjs` → `output: 'export'`, `images.unoptimized: true`) dan di-deploy ke Cloudflare Pages sebagai situs statis biasa — tanpa adapter, tanpa Workers, tanpa biaya tambahan. Konsekuensinya:

- Halaman detail `/aktivitas/[id]` di-pre-render saat build dari data Supabase yang ada **saat itu** (`generateStaticParams`). Bila ada aktivitas baru, lakukan **build ulang** (atau rebuild otomatis via webhook GitHub → Cloudflare Pages) agar halaman detail barunya terbentuk. Bila env Supabase kosong saat build, hanya halaman placeholder `/aktivitas/contoh` yang di-pre-render (menampilkan empty state yang sopan); halaman detail asli terbentuk setelah build ulang saat Supabase terhubung.

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # isi NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev                  # http://localhost:3000
npm run build                # menghasilkan folder out/
npm run start                # (opsional) menjalankan server Next; untuk uji hasil export pakai: npx serve out
```

Tanpa `.env.local`, situs tetap jalan — semua bagian dinamis menampilkan empty state yang sopan dan form menampilkan pesan konfigurasi (bukan gagal diam-diam).

## Struktur folder

```
website-ydis/
├── app/                    # App Router
│   ├── layout.tsx          # metadata SEO, font, Navbar, Footer, FAB WhatsApp
│   ├── page.tsx            # Beranda (hero, program, aktivitas, mitra kondisional)
│   ├── profil/page.tsx     # Profil + anchor tabs + legalitas + pengurus
│   ├── program/page.tsx    # 4 pilar program + kampanye aktif
│   ├── unit/page.tsx       # Tab 4 unit + tombol PSB → https://assarqowi.ponpes.id/#psb
│   ├── galeri/page.tsx     # Grid + filter kategori + lightbox
│   ├── aktivitas/page.tsx  # Daftar aktivitas
│   ├── aktivitas/[id]/     # Detail aktivitas (generateStaticParams)
│   └── kontak-donasi/      # Donasi (rekening + QRIS + konfirmasi) & kemitraan
├── components/             # Navbar, Footer, Logo, WhatsAppFab, ActivityCard
├── lib/
│   ├── site.ts             # Konstanta situs (nama, alamat, WA, sosmed, maps)
│   ├── types.ts            # Tipe data Supabase
│   └── supabase.ts         # Client anon + fungsi fetch/insert (graceful bila env kosong)
├── public/
│   ├── robots.txt, sitemap.xml
│   └── images/             # slot opsional hero.jpg & qris.jpg (lihat README di dalamnya)
├── supabase/
│   ├── supabase-setup.sql  # Skema + RLS + bucket (idempotent)
│   └── seed-data.sql       # Hanya baris [CONTOH] — hapus setelah data asli diisi
├── README.md
├── PANDUAN_DEPLOY.md
└── DATA_YANG_DIBUTUHKAN.md
```

## Palet & identitas

- Utama: Emerald `#065F46` · Latar: Warm Off-White `#FAF9F6` · CTA emas: `#D97706` · Teks: Slate Dark `#1E293B`
- Logo: logo resmi yayasan (`components/Logo.tsx` memakai `SITE.logoUrl` dari bucket Supabase `ydis-assets/logo-ydis.png`).
- Hero: gradasi emerald + pola SVG; foto `public/images/hero.jpg` dipakai otomatis bila file ada.

## Data yang belum diketahui

Semua yang belum diketahui (nomor SK Kemenkumham, Akta Notaris, nama/jabatan pengurus, nomor rekening, QRIS, nomor Humas) tampil sebagai placeholder **`[ISI DULU]`** — bukan karangan. Daftar lengkapnya di `DATA_YANG_DIBUTUHKAN.md`.

## Keamanan

- Hanya anon key Supabase yang dipakai di situs (boleh publik). **Jangan pernah** menaruh service_role key di repo.
- Data form (pendaftaran, donasi, kemitraan) hanya bisa di-INSERT oleh anon — tidak bisa di-SELECT; panitia membacanya lewat Supabase Dashboard.
