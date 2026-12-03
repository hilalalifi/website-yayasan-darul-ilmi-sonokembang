-- ==========================================================================
-- seed-data.sql — Baris CONTOH untuk website Yayasan Darul Ilmi Sonokembang.
--
-- PENTING: file ini HANYA berisi 1 baris contoh yang jelas berlabel
-- "[CONTOH]" di tiap tabel publik — BUKAN data asli. Jangan jadikan contoh
-- ini sebagai konten resmi situs.
--
-- CARA MENGHAPUS CONTOH (setelah data asli diisi panitia):
--   DELETE FROM public.activities WHERE judul LIKE '[CONTOH]%';
--   DELETE FROM public.partners  WHERE nama_mitra LIKE '[CONTOH]%';
--   DELETE FROM public.staff     WHERE nama LIKE '[CONTOH]%';
--   DELETE FROM public.programs  WHERE judul LIKE '[CONTOH]%';
--   DELETE FROM public.galleries WHERE judul LIKE '[CONTOH]%';
-- Tabel form (registrations, donations, partnership_inquiries) TIDAK di-seed
-- sama sekali — isinya hanya berasal dari formulir situs yang sebenarnya.
-- ==========================================================================

-- 1 contoh aktivitas (terbit)
INSERT INTO public.activities (judul, slug, kategori, ringkasan, isi_konten, cover_url, tanggal_publikasi, is_published)
VALUES (
  '[CONTOH] Pengajian Akbar Peringatan Maulid Nabi di Sonokembang',
  'contoh-pengajian-maulid',
  'Kegiatan',
  'Contoh ringkasan kegiatan — hapus baris ini setelah data asli diisi.',
  'Isi contoh kegiatan. Ganti dengan isi berita/kegiatan asli dari panitia.',
  NULL,
  CURRENT_DATE,
  true
)
ON CONFLICT DO NOTHING;

-- 1 contoh mitra (aktif)
INSERT INTO public.partners (nama_mitra, logo_url, website_url, is_active, urutan)
VALUES ('[CONTOH] Mitra Teladan', NULL, NULL, true, 1)
ON CONFLICT DO NOTHING;

-- 1 contoh pengurus (aktif)
INSERT INTO public.staff (nama, jabatan, kelompok, foto_url, urutan, is_active)
VALUES ('[CONTOH] Nama Pengurus', '[CONTOH] Jabatan', 'Pengurus', NULL, 1, true)
ON CONFLICT DO NOTHING;

-- 1 contoh kampanye (aktif)
INSERT INTO public.programs (judul, pilar, deskripsi, target_dana, dana_terkumpul, is_active)
VALUES (
  '[CONTOH] Pembangunan Ruang Kelas TPQ',
  'Pendidikan',
  'Contoh kampanye — hapus baris ini setelah kampanye asli diisi panitia.',
  50000000,
  0,
  true
)
ON CONFLICT DO NOTHING;

-- 1 contoh galeri (terbit)
INSERT INTO public.galleries (judul, kategori, image_url, keterangan, is_published, urutan)
VALUES ('[CONTOH] Kegiatan Santri', 'Pesantren', NULL, 'Contoh foto galeri — isi image_url setelah gambar diunggah ke bucket ydis-assets.', true, 1)
ON CONFLICT DO NOTHING;
