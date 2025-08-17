/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    fontFamily: {
      IBM: ['IBM Plex Sans Arabic', 'sans-serif'],
    },
    container: {
      center: true,
      width: '100%',
      padding: {
        DEFAULT: '1.5rem',
        sm: '1.5rem',
        md: '2.rem',
        lg: '3rem',
        xl: '4rem',
      },
    },
    screens: {
      xs: '425px',
      sm: '576px',
      md: '768px',
      lg: '992px',
      xl: '1200px',
    },
    extend: {
      colors: {
        primary:{
          DEFAULT:'#1E3A8A',
          light:'#3E78DB',
          dark:'#0E1D70',
          200:'#2A4FB4',
          300:'#3361BB'
        },
        secondary:{
          DEFAULT:'#FAC439',
          dark:'#FF1F12',
          light:'#FFBA5B',
        },
        gray:{
          DEFAULT:'#D9D9D9'
        }
      }
    },
  },
  plugins: [],
}
