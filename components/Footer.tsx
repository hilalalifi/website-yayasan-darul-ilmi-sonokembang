import Link from 'next/link';
import { NAV_LINKS, SITE } from '@/lib/site';
import { Logo } from './Logo';

const SOCIAL_BUTTONS = [
  {
    label: 'YouTube',
    href: SITE.social.youtube,
    path: 'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
  },
  {
    label: 'Instagram',
    href: SITE.social.instagram,
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.73 1.69 4.88 4.88.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.18-1.63 4.73-4.88 4.88-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.73-1.7-4.88-4.88C2.18 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.86 2.38 7.11 2.23 8.38 2.18 8.76 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 3.99zm6.4-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z',
  },
  {
    label: 'TikTok',
    href: SITE.social.tiktok,
    path: 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z',
  },
  {
    label: 'Facebook',
    href: SITE.social.facebook,
    path: 'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07z',
  },
];

export function Footer() {
  return (
    <footer className="bg-emerald-900 text-emerald-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Kolom 1 — Identitas */}
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-emerald-100/90">
            Yayasan Darul Ilmi Sonokembang (YDIS) — lembaga nirlaba yang menaungi Pondok Pesantren Sirojul Ulum
            As-Sarqowi, sekolah formal, TPQ Raudlatul Ulum, dan Madrasah Diniyah di Sonokembang, Gondanglegi,
            Malang. Berdiri tahun {SITE.foundedYear}.
          </p>
          <p className="mt-4 text-sm">
            Website utama pesantren:{' '}
            <a
              href={SITE.pesantrenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-500 underline hover:text-white"
            >
              assarqowi.ponpes.id
            </a>
          </p>
        </div>

        {/* Kolom 2 — Tautan cepat */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Tautan Cepat</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-emerald-100/90 hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom 3 — Alamat & kontak */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Sekretariat</h3>
          <address className="mt-4 text-sm not-italic leading-relaxed text-emerald-100/90">
            {SITE.address}
            <br />
            {SITE.waLabel}:{' '}
            <a
              href={`https://wa.me/${SITE.waNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-500 hover:text-white"
            >
              {SITE.waDisplay}
            </a>
          </address>
          <p className="mt-3 text-sm">
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-500 underline hover:text-white"
            >
              Lihat di Google Maps →
            </a>
          </p>
        </div>

        {/* Kolom 4 — Media sosial */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Ikuti Kami</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {SOCIAL_BUTTONS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-sm font-semibold text-emerald-50 transition hover:border-gold-500 hover:bg-gold-500 hover:text-emerald-900"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
                  <path d={social.path} />
                </svg>
                {social.label}
              </a>
            ))}
          </div>
          <p className="mt-4 font-arabic text-lg text-gold-500" dir="rtl" lang="ar">
            خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
          </p>
          <p className="mt-1 text-xs text-emerald-100/70">
            “Sebaik-baik kalian adalah yang mempelajari Al-Qur’an dan mengajarkannya.” (HR. Bukhari)
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-emerald-100/70">
        © {new Date().getFullYear()} Yayasan Darul Ilmi Sonokembang. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}
