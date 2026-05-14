/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        display: ['Lexend', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#edf7f4',
          100: '#d0ede6',
          200: '#a3dcd0',
          300: '#6fc4b3',
          400: '#3da896',
          500: '#1e8c7a',
          600: '#147061',
          700: '#105549',
          800: '#0d3d35',
          900: '#092b25',
        },
        warm: {
          50:  '#fdf8f0',
          100: '#faefd9',
          200: '#f4deb0',
          300: '#ecc87f',
          400: '#e2ad50',
          500: '#d4922a',
          600: '#b5761e',
          700: '#8f5a17',
          800: '#6b4111',
          900: '#4a2d0b',
        },
      },
      fontSize: {
        base: ['1rem', { lineHeight: '1.6' }],
        lg:   ['1.125rem', { lineHeight: '1.6' }],
        xl:   ['1.25rem', { lineHeight: '1.5' }],
        '2xl':['1.5rem', { lineHeight: '1.4' }],
        '3xl':['1.875rem', { lineHeight: '1.3' }],
      },
    },
  },
  plugins: [],
}
