/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#0F3D2E',
          rich: '#165440',
          muted: '#236B53',
          tint: '#E8F0EC',
        },
        gold: {
          antique: '#C5A059',
          bright: '#D4AF37',
          muted: '#9E7D3B',
          soft: '#F5ECD8',
        },
        ivory: {
          warm: '#FAF6EE',
          parchment: '#F3ECE0',
          card: '#FFFDF9',
        },
        brown: {
          dark: '#2C1E16',
          medium: '#4A3528',
          light: '#7A6254',
        },
        night: {
          bg: '#0E1714',
          surface: '#15221D',
          card: '#1B2B25',
          border: '#283F36',
        },
      },
      fontFamily: {
        malayalam: ['"Anek Malayalam"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', 'Georgia', 'serif'],
        english: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Amiri"', 'Georgia', 'serif'],
      },
      boxShadow: {
        manuscript: '0 4px 20px -2px rgba(44, 30, 22, 0.08), 0 0 0 1px rgba(197, 160, 89, 0.22)',
        'manuscript-dark': '0 4px 24px -2px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(197, 160, 89, 0.2)',
      },
    },
  },
  plugins: [],
};
