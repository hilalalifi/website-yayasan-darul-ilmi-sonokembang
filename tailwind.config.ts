import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Palet resmi YDIS
        emerald: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          700: '#047857',
          800: '#065F46', // warna utama
          900: '#064E3B',
        },
        gold: {
          500: '#D97706', // aksen / CTA utama
          600: '#B45309',
        },
        cream: '#FAF9F6', // latar warm off-white
        ink: '#1E293B', // teks utama (slate dark)
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-amiri)', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
