/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFFFFF',
        cream: '#FFF4E6',
        parchment: '#FFE8CC',
        maroon: '#FFF4E6',
        'maroon-deep': '#141414',
        saffron: '#FF4D00',
        'saffron-light': '#FF6A2B',
        'saffron-dark': '#D94100',
        ink: '#141414',
        charcoal: '#1F1F1F',
        muted: '#555555',
        // Homepage redesign palette (drawn from the Urban Tadka logo)
        ut: {
          paper: '#F4EBDD',
          'paper-deep': '#EADBC5',
          ink: '#1B1411',
          'ink-soft': '#2A211C',
          clay: '#D9531E',
          'clay-deep': '#B6431A',
          maroon: '#6E2417',
          turmeric: '#D9A23A',
          leaf: '#26382D',
          smoke: '#6B5E55',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', 'Outfit', '"Noto Sans TC"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans TC"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        archivo: ['"Archivo Black"', 'sans-serif'],
        serif: ['Cabin', '"Noto Sans TC"', 'system-ui', 'sans-serif'],
        body: ['Cabin', '"Noto Sans TC"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(20, 20, 20, 0.12)',
        'card-hover': '0 18px 40px -14px rgba(255, 77, 0, 0.22)',
      },
    },
  },
  plugins: [],
};
