/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#171514",
        charcoal: "#24201d",
        cream: "#fbf6ee",
        porcelain: "#fffdf8",
        bronze: "#b8894d",
        bronzeDark: "#8f6738",
        sand: "#e8dccb",
        stone: "#8d8172",
        mist: "#f3ece2",
        sage: "#6f7d68",
        wine: "#6d3439"
      },
      boxShadow: {
        luxe: "0 0 0 1px rgba(23,21,20,0.06), 0 18px 45px rgba(23,21,20,0.12)",
        soft: "0 0 0 1px rgba(23,21,20,0.05), 0 8px 22px rgba(23,21,20,0.08)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
