// Konstanta situs — HANYA fakta yang sudah diverifikasi.
// Yang belum diketahui sengaja ditulis sebagai placeholder "[ISI DULU]",
// bukan dikarang. Lihat DATA_YANG_DIBUTUHKAN.md.

export const SITE = {
  name: 'Yayasan Darul Ilmi Sonokembang',
  shortName: 'YDIS',
  tagline: 'Mencetak Generasi Berilmu, Berakhlak Qur’ani, dan Mandiri',
  domain: 'https://ydis.assarqowi.ponpes.id',
  foundedYear: 2015, // tahun berdirinya yayasan; pesantren di bawahnya berdiri 4 Jan 2002
  address: 'Dusun Sonokembang RT 01 RW 04, Sepanjang, Gondanglegi, Kab. Malang 65174',
  // Nomor WA pesantren yang diketahui; nomor Humas YDIS masih perlu dikonfirmasi.
  waNumber: '6282335356582',
  waDisplay: '0823-3535-6582',
  waLabel: 'WhatsApp Yayasan/Pesantren',
  mapsUrl: 'https://maps.app.goo.gl/ptZVmnf5JmqXrCyy9',
  // Embed Google Maps dari pin pesantren (tanpa API key).
  mapsEmbed:
    'https://maps.google.com/maps?q=Pondok%20Pesantren%20Sirojul%20Ulum%20As-Sarqowi%2C%20Sonokembang%2C%20Gondanglegi%2C%20Malang&t=&z=15&ie=UTF8&iwloc=&output=embed',
  pesantrenUrl: 'https://assarqowi.ponpes.id',
  // Website SMP PGRI AS SARQOWI (live sejak 3 Des 2026).
  smpUrl: 'https://smp.assarqowi.ponpes.id',
  // Logo resmi yayasan — logo asli berlatar transparan kiriman Muhammad
  // 10 Des 2026 (logo-ydis-v2.png, 334x337); logo lama logo-ydis.png
  // tetap tersimpan di bucket sebagai arsip.
  logoUrl:
    'https://cbazgmedzqmufyelnrlh.supabase.co/storage/v1/object/public/ydis-assets/logo-ydis-v2.png',
  // Nomor SK Kemenkumham — dari dokumen Struktur_Yayasan.docx (3 Des 2026).
  skKemenkumham: 'AHU-0003482.AH.01.04.Tahun 2026',
  social: {
    youtube: 'https://www.youtube.com/@darulilmi_sonokembang',
    instagram: 'https://www.instagram.com/ppsirojululumassarqowi',
    tiktok: 'https://www.tiktok.com/@ppsirojululumassarqowi',
    // Facebook Pondok Pesantren Sirojul Ulum As-Sarqowi.
    facebook: 'https://www.facebook.com/assarqowi',
  },
  // Placeholder yang BELUM diketahui — jangan diisi karangan.
  placeholders: {
    aktaNotaris: '[ISI DULU: Nomor Akta Notaris]',
    rekening: '[ISI DULU: Bank + nomor rekening resmi atas nama Yayasan Darul Ilmi Sonokembang]',
    qris: '[ISI DULU: unggah gambar QRIS ke public/images/qris.jpg]',
    humasWa: '[ISI DULU: nomor WhatsApp Humas YDIS — konfirmasi ke pengurus]',
  },
};

export const NAV_LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/profil', label: 'Profil' },
  { href: '/program', label: 'Program' },
  { href: '/unit', label: 'Unit Kegiatan' },
  { href: '/galeri', label: 'Galeri' },
  { href: '/aktivitas', label: 'Aktivitas' },
  { href: '/kontak-donasi', label: 'Kontak & Donasi' },
];

export const UNITS = [
  { id: 'pesantren', label: 'Pesantren' },
  { id: 'sekolah-formal', label: 'Sekolah Formal' },
  { id: 'tpq', label: 'TPQ' },
  { id: 'madrasah-diniyah', label: 'Madrasah Diniyah' },
] as const;

export type UnitId = (typeof UNITS)[number]['id'];

export const UNIT_LABELS: Record<string, string> = {
  pesantren: 'Pesantren',
  'sekolah-formal': 'Sekolah Formal',
  tpq: 'TPQ',
  'madrasah-diniyah': 'Madrasah Diniyah',
};

export const GALLERY_CATEGORIES = [
  'Semua',
  'Pesantren',
  'Sekolah Formal',
  'TPQ',
  'Madrasah Diniyah',
  'Sosial',
];
