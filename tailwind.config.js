/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#05060A',
          900: '#0A0C12',
          850: '#0E1118',
          800: '#13161F',
          700: '#1A1E2A',
          600: '#222636',
          500: '#2C3142',
          400: '#3A4055',
          300: '#5A6175',
          200: '#8A92A6',
          100: '#C2C8D6',
          50: '#E8EBF2',
        },
        accent: {
          glow: '#5EEAD4',
          blue: '#3B82F6',
          cyan: '#22D3EE',
          violet: '#8B5CF6',
          emerald: '#10B981',
          crimson: '#F43F5E',
          amber: '#F59E0B',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(94,234,212,0.12), 0 8px 40px -12px rgba(94,234,212,0.25)',
        soft: '0 1px 2px rgba(0,0,0,0.4), 0 12px 40px -16px rgba(0,0,0,0.6)',
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 48px -20px rgba(0,0,0,0.7)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        aurora: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(4%, -3%) scale(1.05)' },
          '66%': { transform: 'translate(-3%, 4%) scale(0.97)' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        pulseRing: 'pulseRing 2s ease-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        blink: 'blink 1s step-start infinite',
      },
    },
  },
  plugins: [],
};
