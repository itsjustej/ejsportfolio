/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aggie: '#004684', // A&T blue
        gold: '#FDB927', // A&T gold
        ink: '#06294A',
        muted: '#40586F',
        mist: '#EDF6F9',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
