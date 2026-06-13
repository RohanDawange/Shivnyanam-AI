import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        saffron: {
          DEFAULT: "#D97706",
          50:  "#FFF8EB",
          100: "#FEF0C7",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
        },
        gold: {
          DEFAULT: "#B7960C",
          light: "#F5D060",
        },
        maratha: {
          dark:  "#1A0A00",
          brown: "#3B1F0A",
          stone: "#6B4226",
        },
      },
      fontFamily: {
        display: ["ui-serif", "Georgia", "Cambria", "serif"],
        body:    ["ui-sans-serif", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in":    "fadeIn 0.5s ease-in-out",
        "slide-up":   "slideUp 0.4s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        fadeIn:  { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { opacity: "0", transform: "translateY(10px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
      },
    },
  },
} satisfies Config;
