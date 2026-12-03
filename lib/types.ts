export interface Activity {
  id: number;
  judul: string;
  slug: string | null;
  kategori: string | null;
  ringkasan: string | null;
  isi_konten: string | null;
  cover_url: string | null;
  tanggal_publikasi: string | null;
  is_published: boolean;
}

export interface Partner {
  id: number;
  nama_mitra: string;
  logo_url: string | null;
  website_url: string | null;
  is_active: boolean;
  urutan: number | null;
}

export interface Staff {
  id: number;
  nama: string;
  jabatan: string;
  kelompok: string | null;
  foto_url: string | null;
  urutan: number | null;
  is_active: boolean;
}

export interface ProgramItem {
  id: number;
  judul: string;
  pilar: string;
  deskripsi: string | null;
  target_dana: number | null;
  dana_terkumpul: number | null;
  is_active: boolean;
}

export interface RegistrationInput {
  nama_lengkap: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  unit_pilihan: string;
  nama_orang_tua: string;
  no_wa: string;
  alamat: string;
}

export interface GalleryItem {
  id: number;
  judul: string | null;
  kategori: string | null;
  image_url: string | null;
  keterangan: string | null;
  is_published: boolean;
  urutan: number | null;
}

export interface DonationInput {
  nama_donatur: string;
  nominal: number;
  metode: string;
  tanggal_transfer: string;
  catatan: string | null;
  no_wa: string | null;
}

export interface PartnershipInquiryInput {
  nama: string;
  instansi: string | null;
  no_wa: string;
  email: string | null;
  jenis_kemitraan: string;
  pesan: string;
}
