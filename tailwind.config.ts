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
          50: "#fdf2f3",
          100: "#fce7e9",
          200: "#f8d0d5",
          300: "#f2a9b3",
          400: "#e87888",
          500: "#d6455d",
          600: "#b8233c",
          700: "#991b31",
          800: "#7f192c",
          900: "#6b1929",
          950: "#3b0913",
        },
        surface: {
          50: "#faf9f7",
          100: "#f3f1ed",
          200: "#e6e2db",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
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
