/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdfaf5',
          100: '#faf4e8',
          200: '#f5e8d0',
          300: '#ead5b0',
          400: '#dbbf8a',
          500: '#c9a468',
          600: '#b08848',
          700: '#8f6c38',
          800: '#6e5230',
          900: '#4a3520',
        },
        chocolate: {
          50: '#fdf8f3',
          100: '#f7ece0',
          200: '#edd5bc',
          300: '#dfb78e',
          400: '#cd9260',
          500: '#bf7840',
          600: '#a86030',
          700: '#8a4a28',
          800: '#6f3c24',
          900: '#3d2414',
        },
        khaki: {
          50: '#f7f7f2',
          100: '#f0efe6',
          200: '#dcdbbf',
          300: '#c8c69a',
          400: '#b2af76',
          500: '#9e9b5c',
          600: '#807d48',
          700: '#63603a',
        },
        gold: {
          200: '#feeea8',
          300: '#fde070',
          400: '#fbcc35',
          500: '#f0b30a',
          600: '#d49005',
        },
        latte: {
          50: '#fefefe',
          100: '#fdfcfb',
          200: '#f9f6f1',
          300: '#f3ede3',
          400: '#e8ddd0',
          500: '#d8c8b5',
          600: '#c0a98d',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}
