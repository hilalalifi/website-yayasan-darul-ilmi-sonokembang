import Link from 'next/link';
import { NAV_LINKS, SITE } from '@/lib/site';
import { Logo } from './Logo';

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
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                YouTube — @darulilmi_sonokembang
              </a>
            </li>
            <li>
              <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                Instagram — @ppsirojululumassarqowi
              </a>
            </li>
            <li>
              <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                TikTok — @ppsirojululumassarqowi
              </a>
            </li>
          </ul>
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
