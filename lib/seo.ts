import type { Metadata } from 'next';
import { SITE } from './site';

/**
 * Metadata unik per halaman: judul, deskripsi, canonical diri sendiri
 * (absolut, trailing slash konsisten dengan sitemap), Open Graph dan
 * Twitter per halaman. Dipakai layout per route dan generateMetadata
 * detail aktivitas, karena halaman klien tidak bisa export metadata.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  type?: 'website' | 'article';
  publishedTime?: string | null;
}): Metadata {
  const url = `${SITE.domain}${path}`;
  const images = [{ url: image || SITE.logoUrl, alt: title }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: SITE.name,
      title: `${title} | ${SITE.name}`,
      description,
      locale: 'id_ID',
      images,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE.name}`,
      description,
      images: images.map((i) => i.url),
    },
    robots: { index: true, follow: true },
  };
}
