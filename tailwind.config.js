/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nassim: ["Nassim", "sans-serif"],
      },
    },
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        sm: 640,    // بدون px و بدون ""
        md: 768,
        lg: 1024,
        xl: 1280,
        "2xl": 1536,
      },
    },
  },
  plugins: [],
};