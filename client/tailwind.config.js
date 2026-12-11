export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "var(--color-navy)",
        sidebar: "var(--color-sidebar)",
        panel: "var(--color-panel)",
        primary: "#22C55E",
        accent: "#8B5CF6"
      },
      boxShadow: {
        glow: "0 0 60px rgba(34,197,94,0.14)"
      }
    }
  },
  plugins: []
};
