import Link from 'next/link';
import { SITE } from '@/lib/site';

/** Logo resmi Yayasan Darul Ilmi Sonokembang — emblem bundar navy di atas
 *  latar transparan, disimpan di bucket Supabase ydis-assets (publik).
 *  Lingkaran putih di belakangnya menjaga logo tetap terbaca, baik di
 *  navbar terang maupun di footer gelap. */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Beranda Yayasan Darul Ilmi Sonokembang">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-gold-500"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SITE.logoUrl} alt="" className="h-11 w-11 object-cover" />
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
