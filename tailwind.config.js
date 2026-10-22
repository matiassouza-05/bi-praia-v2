/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#16263a", accent: "#1f6feb", teal: "#0fb5a6", sun: "#ffc23d",
        cafe: "#f0a019", janta: "#0fb5a6", churr: "#ec7a1c", beb: "#2f8fd6", outros: "#8b5cf6",
        paper: "#f5f3ee", line: "#e2e5dd", muted: "#60716f"
      },
      fontFamily: {
        disp: ["Sora", "system-ui", "sans-serif"],
        body: ["Figtree", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
