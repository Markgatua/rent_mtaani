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
        // Primary color
        primary: 'var(--color-primary)',

        // Secondary color
        secondary: 'var(--color-secondary)',

        // Accent color
        accent: 'var(--color-accent)',
      },
    },
  },
  plugins: [],
}
