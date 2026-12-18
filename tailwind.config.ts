import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f9f1f3",
          100: "#f2e1e5",
          200: "#e4c3cb",
          300: "#cf99a7",
          400: "#a86274",
          500: "#782438",
          600: "#5c1122",
          700: "#4d0d1c",
          800: "#3b0915",
          900: "#2e0710",
          950: "#1f040b",
        },
        surface: {
          50: "#faf9f7",
          100: "#f3f1ed",
          200: "#e6e2db",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
