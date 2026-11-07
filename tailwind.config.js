/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#080706",
        panel: "#14110D",
        neon: "#D9A95B",
        cyber: "#E7D0A7",
        magenta: "#C57B56",
      },
      fontFamily: {
        sans: ["DM Sans", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        neon: "0 0 45px rgba(217, 169, 91, 0.12)",
      },
      backgroundImage: {
        "cyber-grid": "linear-gradient(rgba(217,169,91,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(217,169,91,.045) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
