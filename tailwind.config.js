/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          black: "#050505",
          dark: "#0F0F0F",
          gold: "#D4AF37",
          silver: "#C0C0C0",
        }
      },
    },
  },
  plugins: [],
}