-- ==========================================================================
-- supabase-setup.sql — Skema database + Storage untuk website
-- Yayasan Darul Ilmi Sonokembang (YDIS) — ydis.assarqowi.ponpes.id
--
-- CARA PAKAI: buka Supabase Dashboard > SQL Editor > New query, tempel
-- seluruh isi file ini, lalu Run. Skrip ini IDEMPOTENT (aman dijalankan
-- ulang): memakai IF NOT EXISTS / DROP POLICY IF EXISTS.
-- Setelah itu jalankan seed-data.sql untuk baris contoh berlabel CONTOH.
--
-- POLA RLS (mengikuti pola situs pesantren, migrasi 30 Nov 2026):
-- - Tabel publik (activities, partners, staff, programs, galleries):
--   SELECT publik hanya untuk baris yang terbit/aktif; tulis hanya via
--   dashboard panitia (service_role).
-- - Tabel form (registrations, donations, partnership_inquiries):
--   INSERT publik, TIDAK bisa di-SELECT oleh anon (data pribadi hanya
--   dibaca panitia lewat Supabase Dashboard).
-- - GRANT eksplisit WAJIB: policy RLS saja tidak cukup — tanpa GRANT,
--   PostgREST menolak dengan "permission denied" (42501) meski policy
--   USING (true) sudah ada (ditemukan 30 Nov 2026).
-- - JANGAN PERNAH menaruh service_role key di kode situs / repo GitHub.
-- ==========================================================================

-- --------------------------------------------------------------------------
-- 1. TABEL activities — berita/kegiatan (Beranda + /aktivitas)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.activities (
  id                bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at        timestamptz NOT NULL DEFAULT now(),
  judul             text NOT NULL,
  slug              text,
  kategori          text,
  ringkasan         text,
  isi_konten        text,
  cover_url         text,
  tanggal_publikasi date,
  is_published      boolean NOT NULL DEFAULT false
);
CREATE INDEX IF NOT EXISTS idx_activities_published
  ON public.activities (is_published, tanggal_publikasi DESC NULLS LAST, id DESC);

-- --------------------------------------------------------------------------
-- 2. TABEL partners — mitra kolaborasi (Beranda, kondisional)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.partners (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama_mitra  text NOT NULL,
  logo_url    text,
  website_url text,
  is_active   boolean NOT NULL DEFAULT true,
  urutan      integer
);
CREATE INDEX IF NOT EXISTS idx_partners_active
  ON public.partners (is_active, urutan NULLS LAST, id);

-- --------------------------------------------------------------------------
-- 3. TABEL staff — struktur pengurus (/profil)
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.staff (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama      text NOT NULL,
  jabatan   text NOT NULL,
  kelompok  text,
  foto_url  text,
  urutan    integer,
  is_active boolean NOT NULL DEFAULT true
);
CREATE INDEX IF NOT EXISTS idx_staff_active
  ON public.staff (is_active, urutan NULLS LAST, id);

-- --------------------------------------------------------------------------
-- 4. TABEL programs — kampanye/proyek aktif (/program)
--    pilar: Pendidikan | Pengembangan Ekonomi | Pemberdayaan Masyarakat |
--           Bantuan Kemanusiaan
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.programs (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  judul          text NOT NULL,
  pilar          text NOT NULL,
  deskripsi      text,
  target_dana    numeric,
  dana_terkumpul numeric NOT NULL DEFAULT 0,
  is_active      boolean NOT NULL DEFAULT true
);

-- --------------------------------------------------------------------------
-- 5. TABEL registrations — pendaftaran calon santri/siswa baru (/unit)
--    DATA PRIBADI: tidak bisa dibaca anon (lihat RLS di bawah).
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.registrations (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at     timestamptz NOT NULL DEFAULT now(),
  nama_lengkap   text NOT NULL,
  tempat_lahir   text NOT NULL,
  tanggal_lahir  date NOT NULL,
  jenis_kelamin  text NOT NULL CHECK (jenis_kelamin IN ('Laki-laki', 'Perempuan')),
  unit_pilihan   text NOT NULL,
  nama_orang_tua text NOT NULL,
  no_wa          text NOT NULL,
  alamat         text NOT NULL,
  status         text NOT NULL DEFAULT 'Baru'
);

-- --------------------------------------------------------------------------
-- 6. TABEL galleries — galeri foto (/galeri)
--    kategori: Pesantren | Sekolah Formal | TPQ | Madrasah Diniyah | Sosial
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.galleries (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  judul        text,
  kategori     text,
  image_url    text,
  keterangan   text,
  is_published boolean NOT NULL DEFAULT false,
  urutan       integer
);
CREATE INDEX IF NOT EXISTS idx_galleries_published
  ON public.galleries (is_published, urutan NULLS LAST, id DESC);

-- --------------------------------------------------------------------------
-- 7. TABEL donations — konfirmasi donasi (/kontak-donasi)
--    DATA PRIBADI: tidak bisa dibaca anon.
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.donations (
  id               bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at       timestamptz NOT NULL DEFAULT now(),
  nama_donatur     text NOT NULL,
  nominal          numeric NOT NULL CHECK (nominal > 0),
  metode           text NOT NULL,
  tanggal_transfer date NOT NULL,
  catatan          text,
  no_wa            text
);

-- --------------------------------------------------------------------------
-- 8. TABEL partnership_inquiries — pengajuan kemitraan/pesan (/kontak-donasi#mitra)
--    DATA PRIBADI: tidak bisa dibaca anon.
-- --------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.partnership_inquiries (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at      timestamptz NOT NULL DEFAULT now(),
  nama            text NOT NULL,
  instansi        text,
  no_wa           text NOT NULL,
  email           text,
  jenis_kemitraan text NOT NULL,
  pesan           text NOT NULL,
  status          text NOT NULL DEFAULT 'Baru'
);

-- --------------------------------------------------------------------------
-- 9. ROW LEVEL SECURITY — aktifkan di semua tabel
-- --------------------------------------------------------------------------
ALTER TABLE public.activities              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff                   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.programs                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.galleries               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.donations               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partnership_inquiries   ENABLE ROW LEVEL SECURITY;

-- --- 9a. GRANT — hak akses tingkat tabel untuk anon/authenticated.
GRANT SELECT ON public.activities  TO anon, authenticated;
GRANT SELECT ON public.partners    TO anon, authenticated;
GRANT SELECT ON public.staff       TO anon, authenticated;
GRANT SELECT ON public.programs    TO anon, authenticated;
GRANT SELECT ON public.galleries   TO anon, authenticated;
GRANT INSERT ON public.registrations          TO anon, authenticated;
GRANT INSERT ON public.donations              TO anon, authenticated;
GRANT INSERT ON public.partnership_inquiries  TO anon, authenticated;

-- --- 9b. Tabel publik: SELECT hanya untuk baris terbit/aktif.
DROP POLICY IF EXISTS "baca publik activities" ON public.activities;
CREATE POLICY "baca publik activities" ON public.activities
  FOR SELECT TO anon, authenticated USING (is_published = true);

DROP POLICY IF EXISTS "baca publik partners" ON public.partners;
CREATE POLICY "baca publik partners" ON public.partners
  FOR SELECT TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "baca publik staff" ON public.staff;
CREATE POLICY "baca publik staff" ON public.staff
  FOR SELECT TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "baca publik programs" ON public.programs;
CREATE POLICY "baca publik programs" ON public.programs
  FOR SELECT TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "baca publik galleries" ON public.galleries;
CREATE POLICY "baca publik galleries" ON public.galleries
  FOR SELECT TO anon, authenticated USING (is_published = true);

-- --- 9c. Tabel form: INSERT publik, TIDAK ada policy SELECT untuk anon.
--    UPDATE/DELETE juga tidak diberi policy untuk anon/authenticated,
--    jadi hanya service_role (dashboard panitia) yang bisa mengubah/menghapus.
DROP POLICY IF EXISTS "registrations insert anon" ON public.registrations;
CREATE POLICY "registrations insert anon" ON public.registrations
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "donations insert anon" ON public.donations;
CREATE POLICY "donations insert anon" ON public.donations
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "partnership insert anon" ON public.partnership_inquiries;
CREATE POLICY "partnership insert anon" ON public.partnership_inquiries
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- --------------------------------------------------------------------------
-- 10. STORAGE BUCKETS
--     ydis-assets    : PUBLIK — cover berita, logo mitra, foto pengurus,
--                      galeri. Pengganti tautan Drive "Anyone with the link".
--     ydis-documents : PRIVAT — disiapkan untuk kebutuhan dokumen di masa
--                      depan; belum dipakai form saat ini (tidak ada policy
--                      SELECT/INSERT publik).
-- --------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('ydis-assets', 'ydis-assets', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('ydis-documents', 'ydis-documents', false)
ON CONFLICT (id) DO NOTHING;

-- --- 10a. ydis-assets: siapa saja boleh MEMBACA (unduh gambar situs).
DROP POLICY IF EXISTS "baca publik ydis-assets" ON storage.objects;
CREATE POLICY "baca publik ydis-assets" ON storage.objects
  FOR SELECT TO anon, authenticated USING (bucket_id = 'ydis-assets');

-- --------------------------------------------------------------------------
-- SELESAI. Langkah lanjut: jalankan seed-data.sql, lalu isi
-- NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local
-- dan di environment variables Cloudflare Pages, dan unggah media ke
-- bucket ydis-assets.
-- --------------------------------------------------------------------------
