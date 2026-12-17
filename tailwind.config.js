/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-raised": "rgb(var(--surface-raised) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        "gold-soft": "rgb(var(--gold-soft) / <alpha-value>)",
        crimson: "rgb(var(--crimson) / <alpha-value>)",
        "crimson-soft": "rgb(var(--crimson-soft) / <alpha-value>)",
        pink: "rgb(var(--pink) / <alpha-value>)",
        "pink-soft": "rgb(var(--pink-soft) / <alpha-value>)",
      },
      // Type scale — same names and sizes as the web (tailwind.config.ts).
      // Letter-spacing is applied by components/ui/Text.tsx from lib/theme.ts.
      fontSize: {
        micro: ["10px", { lineHeight: "12px" }],
        caption: ["11px", { lineHeight: "14px" }],
        footnote: ["12px", { lineHeight: "16px" }],
        subhead: ["13px", { lineHeight: "18px" }],
        callout: ["14px", { lineHeight: "20px" }],
        body: ["15px", { lineHeight: "22px" }],
        headline: ["17px", { lineHeight: "22px" }],
        "title-3": ["20px", { lineHeight: "26px" }],
        "title-2": ["24px", { lineHeight: "30px" }],
        "title-1": ["30px", { lineHeight: "36px" }],
        display: ["40px", { lineHeight: "44px" }],
        "display-lg": ["56px", { lineHeight: "60px" }],
      },
      borderRadius: { sm: "8px", md: "12px", lg: "16px", xl: "24px" },
    },
  },
  plugins: [],
};
