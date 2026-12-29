/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0e2f36", muted: "#3f5f65",
        deep: "#075864", sea: "#0a6c78", lagoon: "#35aea9", foam: "#7fd6cb", mist: "#d9f1ec",
        sand: "#f3d9a4", wet: "#e2bf82", shade: "#b98f55",
        coral: "#f0563d", sun: "#ffc83d"
      },
      fontFamily: {
        disp: ["var(--font-disp)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
