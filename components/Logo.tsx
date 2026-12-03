import Link from 'next/link';
import { SITE } from '@/lib/site';

/** Logo teks/SVG sederhana YDIS — bukan logo karangan dari internet.
 *  Ganti dengan logo resmi bila sudah tersedia (lihat DATA_YANG_DIBUTUHKAN.md). */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Beranda Yayasan Darul Ilmi Sonokembang">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-white ring-2 ring-gold-500"
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none">
          <path
            d="M24 6 L27 18 L39 24 L27 30 L24 42 L21 30 L9 24 L21 18 Z"
            fill="#D97706"
            stroke="#fff"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="24" r="3.5" fill="#fff" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={`block text-base font-extrabold tracking-tight ${dark ? 'text-white' : 'text-emerald-800'}`}>
          Yayasan Darul Ilmi
        </span>
        <span className={`block text-xs font-semibold tracking-widest ${dark ? 'text-gold-500' : 'text-gold-600'}`}>
          SONOKEMBANG
        </span>
      </span>
    </Link>
  );
}
