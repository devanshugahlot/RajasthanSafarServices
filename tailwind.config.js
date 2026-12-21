/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: '#E8751A',
          light: '#F59342',
          dark: '#C45B0A',
        },
        maroon: {
          DEFAULT: '#7A1E1E',
          deep: '#4D1111',
          royal: '#5E1515',
          light: '#9B2C2C',
        },
        gold: {
          DEFAULT: '#C9A227',
          light: '#E3C35A',
          dark: '#9D7B14',
        },
        turmeric: '#E6A817',
        peacock: {
          DEFAULT: '#1B5E7B',
          deep: '#0F3D52',
          light: '#2A7FA3',
        },
        sandstone: {
          DEFAULT: '#FBF5EA',
          warm: '#F4E8D1',
          border: '#E2D0B1',
          dark: '#2D1A12',
        },
      },
      fontFamily: {
        serif: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', '"Inter"', 'system-ui', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        royal: '0 18px 45px -15px rgba(77, 17, 17, 0.25)',
        gold: '0 10px 30px -10px rgba(201, 162, 39, 0.35)',
        card: '0 12px 32px -12px rgba(45, 26, 18, 0.14)',
      },
      backgroundImage: {
        'royal-gradient': 'linear-gradient(135deg, #4D1111 0%, #7A1E1E 55%, #9B2C2C 100%)',
        'saffron-gradient': 'linear-gradient(135deg, #E8751A 0%, #C45B0A 60%, #7A1E1E 100%)',
        'gold-gradient': 'linear-gradient(90deg, #9D7B14 0%, #E3C35A 50%, #C9A227 100%)',
      },
      screens: {
        xs: '360px',
        '3xl': '1920px',
        '4k': '2560px',
      },
    },
  },
  plugins: [],
};
