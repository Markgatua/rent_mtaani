/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        brand: {
          green: '#93c15f',
          'gray-azure': '#718ba1',
        },
        // Primary green for buttons and CTAs
        primary: '#93c15f',
        // Secondary gray-azure for backgrounds and accents
        secondary: '#718ba1',
      },
    },
  },
  plugins: [],
}
