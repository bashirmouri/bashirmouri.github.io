/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      colors: {
        board: {
          50: '#1f2937',
          100: '#334155',
          200: '#5b6472',
          600: '#d6d0c4',
          700: '#efe8d9',
          800: '#ffffff',
          900: '#1f2937',
        },
        accent: {
          100: '#e7f2ee',
          300: '#74a896',
          500: '#2f6e5b',
          700: '#245747',
          900: '#17362d',
        },
      },
    },
  },
  plugins: [],
}
