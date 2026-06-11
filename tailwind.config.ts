import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#2a211c",
        cream: "#f8f5f0",
        coffee: {
          50: "#f7f2ed",
          100: "#eee3d7",
          200: "#dcc5af",
          300: "#c59f7f",
          400: "#ad7958",
          500: "#995e3f",
          600: "#7b4631",
          700: "#653729",
          800: "#552f27",
          900: "#492923"
        },
        sage: {
          50: "#f1f5f0",
          100: "#dfe9dd",
          500: "#668363",
          600: "#526b50",
          700: "#435742"
        }
      },
      boxShadow: {
        card: "0 1px 2px rgba(42, 33, 28, 0.04), 0 12px 30px rgba(42, 33, 28, 0.06)"
      }
    }
  },
  plugins: []
};

export default config;
