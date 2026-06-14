import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fef9ee",
          100: "#fdf0d2",
          200: "#faded5",
          300: "#f7c26a",
          400: "#f4a535",
          500: "#f18712",
          600: "#e26a09",
          700: "#bb4f0a",
          800: "#953e10",
          900: "#793411",
          950: "#411905",
        },
        cebolitos: {
          orange: "#F18712",
          green: "#22C55E",
          purple: "#8B5CF6",
          blue: "#3B82F6",
          red: "#EF4444",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
