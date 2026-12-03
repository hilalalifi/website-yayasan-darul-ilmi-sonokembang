/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: seluruh situs di-build menjadi file HTML statis di out/.
  // Kompatibel dengan Cloudflare Pages tanpa @cloudflare/next-on-pages.
  output: 'export',
  images: {
    // next/image butuh server optimasi; pada static export gambar disajikan apa adanya.
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
