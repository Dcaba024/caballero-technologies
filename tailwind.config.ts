import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#050816',
          900: '#0b1120',
          700: '#1f3b5b',
        },
      },
      boxShadow: {
        soft: '0 20px 60px rgba(2, 8, 23, 0.35)',
      },
    },
  },
  plugins: [],
} satisfies Config;
