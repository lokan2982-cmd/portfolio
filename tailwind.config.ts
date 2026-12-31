import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060A13',
          900: '#090F1D',
          800: '#0F1729',
          700: '#162138',
        },
        corporate: {
          DEFAULT: '#14B8A6',
          hover: '#0D9488',
          light: '#2DD4BF',
        },
        gold: {
          DEFAULT: '#20C997',
          light: '#4AE3B5',
          dark: '#0D9488',
        },
        mint: {
          DEFAULT: '#1ED1A1',
          soft: '#34E2B6',
          deep: '#0F9F7A',
        },
        slatecorp: '#64748B',
        offwhite: '#F4F7F9',
        success: '#10B981',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        stats: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        executive: '0 20px 50px -15px rgba(6, 10, 19, 0.25)',
        'executive-dark': '0 20px 50px -15px rgba(0, 0, 0, 0.6)',
        card: '0 8px 30px -12px rgba(6, 10, 19, 0.14)',
        gold: '0 0 0 1px rgba(30, 209, 161, 0.35), 0 12px 35px -10px rgba(30, 209, 161, 0.22)',
        mint: '0 0 40px rgba(30, 209, 161, 0.25)',
      },
      backgroundImage: {
        'industrial-grid':
          'linear-gradient(to right, rgba(100,116,139,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.08) 1px, transparent 1px)',
        'industrial-grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
} satisfies Config;
