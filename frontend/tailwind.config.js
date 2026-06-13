/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f3eefe',
          100: '#e6d9fd',
          200: '#cdb3fb',
          300: '#b08af7',
          400: '#9560f0',
          500: '#7C3AED',
          600: '#6726d6',
          700: '#531db0',
          800: '#3f168a',
          900: '#2b0f64',
        },
        accent: {
          400: '#22d3ee',
          500: '#06B6D4',
          600: '#0891b2',
        },
        surface: {
          DEFAULT: '#FAFAFE',
          dark: '#0F0E17',
        },
        panel: {
          DEFAULT: '#FFFFFF',
          dark: '#1A1825',
        },
        muted: {
          DEFAULT: '#6B7280',
          dark: '#9691A4',
        },
        border: {
          DEFAULT: '#E7E5F0',
          dark: '#2C2838',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,58,237,0.15), 0 8px 30px -8px rgba(124,58,237,0.35)',
        card: '0 4px 24px -8px rgba(15,14,23,0.08)',
        'card-dark': '0 4px 24px -8px rgba(0,0,0,0.4)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(6,182,212,0.12) 100%)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
      },
    },
  },
  plugins: [],
};
