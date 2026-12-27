import type { Metadata } from 'next';
import { Amiri, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppFab } from '@/components/WhatsAppFab';
import { SITE } from '@/lib/site';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: 'Yayasan Darul Ilmi Sonokembang — Mencetak Generasi Berilmu, Berakhlak Qur’ani, dan Mandiri',
    template: '%s | Yayasan Darul Ilmi Sonokembang',
  },
  description:
    'Yayasan Darul Ilmi Sonokembang (YDIS) menaungi Pondok Pesantren Sirojul Ulum As-Sarqowi, sekolah formal, TPQ Raudlatul Ulum, dan Madrasah Diniyah di Sonokembang, Gondanglegi, Malang. Pendidikan keagamaan, pemberdayaan masyarakat, dan pengembangan ekonomi umat.',
  keywords: [
    'Yayasan Darul Ilmi Sonokembang',
    'YDIS',
    'Pondok Pesantren Sirojul Ulum As-Sarqowi',
    'TPQ Raudlatul Ulum',
    'Gondanglegi',
    'Malang',
    'Pesantren Malang',
  ],
  authors: [{ name: 'Yayasan Darul Ilmi Sonokembang' }],
  alternates: { canonical: `${SITE.domain}/` },
  openGraph: {
    type: 'website',
    url: `${SITE.domain}/`,
    siteName: SITE.name,
    title: 'Yayasan Darul Ilmi Sonokembang',
    description:
      'Mencetak Generasi Berilmu, Berakhlak Qur’ani, dan Mandiri — Pondok Pesantren Sirojul Ulum As-Sarqowi, sekolah formal, TPQ, dan Madrasah Diniyah.',
    locale: 'id_ID',
    images: [{ url: SITE.logoUrl, alt: 'Logo Yayasan Darul Ilmi Sonokembang' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yayasan Darul Ilmi Sonokembang',
    description: 'Mencetak Generasi Berilmu, Berakhlak Qur’ani, dan Mandiri.',
  },
  robots: { index: true, follow: true },
  icons: { icon: SITE.logoUrl, apple: SITE.logoUrl },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: SITE.name,
  alternateName: SITE.shortName,
  url: `${SITE.domain}/`,
  logo: SITE.logoUrl,
  foundingDate: String(SITE.foundedYear),
  slogan: SITE.tagline,
  identifier: {
    '@type': 'PropertyValue',
    name: 'SK Kemenkumham',
    value: SITE.skKemenkumham,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Dusun Sonokembang RT 01 RW 04, Sepanjang',
    addressLocality: 'Gondanglegi',
    addressRegion: 'Kab. Malang',
    postalCode: '65174',
    addressCountry: 'ID',
  },
  sameAs: [SITE.social.youtube, SITE.social.instagram, SITE.social.tiktok, SITE.social.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} ${amiri.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
