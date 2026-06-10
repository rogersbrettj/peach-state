import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        peach: {
          50: "#fff8f2",
          100: "#ffead9",
          200: "#ffd0ad",
          300: "#ffad72",
          400: "#ff8242",
          500: "#f96622",
          600: "#e94a12",
          700: "#c13712",
          800: "#9a3017",
          900: "#7c2b17"
        },
        navy: {
          900: "#102b3f",
          950: "#092033"
        },
        skywash: "#eaf8fb",
        mintwash: "#eff9f1"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(16, 43, 63, 0.10)",
        card: "0 12px 34px rgba(16, 43, 63, 0.08)"
      },
      fontFamily: {
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
} satisfies Config;
