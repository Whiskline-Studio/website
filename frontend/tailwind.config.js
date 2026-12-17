/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // acento de contraste (ver styles/palette.css e composables/useAccentTest.ts)
        accent: "rgb(var(--wl-accent-rgb) / <alpha-value>)",
      },
    },
  },
  plugins: [],
}