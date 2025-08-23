/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./app/**/*.{js,ts,jsx,tsx,mdx}",
      "./pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
      extend: {
        fontFamily: {
          lato: ["var(--font-lato)", "sans-serif"],
          bebas: ["var(--font-bebas-neue)", "sans-serif"],
          inter: ["var(--font-inter)", "sans-serif"],
        },
      },
    },
    plugins: [],
  }