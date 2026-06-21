import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        cocoa: "#3B2A24",
        berry: "#8E254D",
        rose: "#F4C7C3",
        pistachio: "#9CAF88",
        butter: "#F5D77E"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "ui-serif", "serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(59, 42, 36, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
