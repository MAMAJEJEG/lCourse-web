/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fresh-green': '#00B894',
        'fresh-light': '#F8F9FA',
        'fresh-dark': '#2D3436',
      },
      borderRadius: {
        'fresh': '12px',
      }
    },
  },
  plugins: [],
}