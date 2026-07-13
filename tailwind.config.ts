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
        steel: {
          300: '#cbd5e1',
          400: '#94a3b8',
          600: '#475569',
        },
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(2, 8, 23, 0.35)',
        glow: '0 0 0 1px rgba(125, 211, 252, 0.25), 0 20px 45px rgba(56, 189, 248, 0.25)',
      },
      transitionTimingFunction: {
        snap: 'cubic-bezier(0.2, 1.5, 0.4, 1)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(20px, -30px)' },
        },
        'float-slower': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(-25px, 25px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        scan: {
          '0%': { transform: 'translateY(-110%)' },
          '100%': { transform: 'translateY(210%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'dash-flow': {
          '0%': { strokeDashoffset: '240' },
          '100%': { strokeDashoffset: '0' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        flicker: {
          '0%': { opacity: '0' },
          '6%': { opacity: '1' },
          '8%': { opacity: '0.3' },
          '10%': { opacity: '1' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 14s ease-in-out infinite',
        'float-slower': 'float-slower 18s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
        scan: 'scan 5s linear infinite',
        shimmer: 'shimmer 5s linear infinite',
        'dash-flow': 'dash-flow 3.5s linear infinite',
        blink: 'blink 1.4s step-start infinite',
        flicker: 'flicker 1.4s ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
