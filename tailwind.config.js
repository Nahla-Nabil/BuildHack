/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#CE1126',
          light: '#e63e4e',
          dark: '#a30e1e',
        },
        secondary: '#1D4E89',
        accent: '#FFC72C',
        background: '#F7F7F7',
        text: '#333333',
      },
      fontFamily: {
        sans: ['Tajawal', 'sans-serif'],
        serif: ['Amiri', 'serif'],
      },
    },
  },
  plugins: [],
};