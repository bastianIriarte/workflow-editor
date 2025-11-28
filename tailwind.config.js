// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Montserrat'", "sans-serif"], // Montserrat ahora es la fuente global
      },
    },
  },
  plugins: [],
}
