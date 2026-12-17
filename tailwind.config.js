/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#0B3B2B',
          rich: '#12523D',
          muted: '#1E6B50',
          tint: '#E6F1EC',
        },
        gold: {
          antique: '#C8A24A',
          bright: '#DFB95B',
          muted: '#9A782C',
          soft: '#F6EBD2',
        },
        ivory: {
          warm: '#FBF8F1',
          parchment: '#F2EBD9',
          card: '#FFFEFA',
        },
        brown: {
          dark: '#1F1812',
          medium: '#453428',
          light: '#735D4E',
        },
        night: {
          bg: '#0A1310',
          surface: '#111F1A',
          card: '#172922',
          border: '#264035',
        },
      },
      fontFamily: {
        malayalam: ['"Anek Malayalam"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', 'Georgia', 'serif'],
        english: ['"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Amiri"', 'Georgia', 'serif'],
      },
      boxShadow: {
        manuscript: '0 6px 24px -4px rgba(31, 24, 18, 0.08), 0 0 0 1px rgba(200, 162, 74, 0.25)',
        'manuscript-dark': '0 6px 28px -4px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(200, 162, 74, 0.22)',
      },
    },
  },
  plugins: [],
};
