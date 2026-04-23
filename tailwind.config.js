/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f2f7f6',
          100: '#e1eeeb',
          200: '#c5ddd8',
          300: '#9bc2b9',
          400: '#6d9e92',
          500: '#366358', // Confirmed Primary
          600: '#31584f',
          700: '#2a4941',
          800: '#243b36',
          900: '#21332f',
          950: '#121d1b',
        },
      },
      transitionDuration: {
        '400': '400ms',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
