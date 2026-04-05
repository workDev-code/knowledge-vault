import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070b16",
        surface: "#0f1729",
        surfaceSoft: "#131d34",
        borderSoft: "#233253",
        primary: "#7c9cff",
        primaryStrong: "#5b7fff",
        textMain: "#f8fbff",
        textSoft: "#b7c4db",
        textMuted: "#8fa2c2",
      },
      boxShadow: {
        glow: "0 10px 30px rgba(91, 127, 255, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
