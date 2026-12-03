'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/site';
import { Logo } from './Logo';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-800/10 bg-cream/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Navigasi utama">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                  pathname === link.href ? 'bg-emerald-800 text-white' : 'text-ink hover:bg-emerald-800/10 hover:text-emerald-800'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link
            href="/kontak-donasi"
            className="hidden rounded-lg bg-gold-500 px-4 py-2 text-sm font-bold text-white shadow transition hover:bg-gold-600 sm:inline-block"
          >
            Donasi
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-emerald-800 hover:bg-emerald-800/10 lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-emerald-800/10 bg-cream px-4 pb-4 pt-2 lg:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-md px-3 py-2 text-sm font-semibold ${
                    pathname === link.href ? 'bg-emerald-800 text-white' : 'text-ink hover:bg-emerald-800/10'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/kontak-donasi"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-lg bg-gold-500 px-3 py-2 text-center text-sm font-bold text-white"
              >
                Donasi
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
