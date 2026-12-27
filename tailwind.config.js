/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', '"Noto Sans Myanmar"', '"Padauk"', '"Pyidaungsu"', 'system-ui', 'sans-serif'],
        myanmar: ['"Noto Sans Myanmar"', '"Padauk"', '"Pyidaungsu"', '"Myanmar Text"', 'sans-serif'],
        display: ['"Inter Variable"', '"Noto Sans Myanmar"', '"Padauk"', 'sans-serif'],
      },
      colors: {
        space: {
          950: '#02030a',
          900: '#050714',
          800: '#0a0e22',
          700: '#111735',
        },
        aurora: {
          300: '#8be9ff',
          400: '#4dd6ff',
          500: '#1eb8f0',
        },
        solar: {
          300: '#ffd48a',
          400: '#ffb347',
          500: '#ff8a2a',
        },
      },
      boxShadow: {
        glass: '0 24px 70px -24px rgba(0, 0, 0, 0.8), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        glow: '0 0 32px -6px rgba(77, 214, 255, 0.45)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.4s ease both',
        'pulse-soft': 'pulse-soft 2.6s ease-in-out infinite',
        'spin-slow': 'spin-slow 1.4s linear infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
};
