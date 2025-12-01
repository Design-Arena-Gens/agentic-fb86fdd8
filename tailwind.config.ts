import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: "#050505",
          900: "#0a0a0a",
          850: "#121212",
          800: "#1a1a1a",
        },
        accent: {
          electric: "#00f0ff",
          pulse: "#b066ff",
          neon: "#39ff14",
        },
        silver: "#f5f5f5",
      },
      fontFamily: {
        display: ["var(--font-heading)", ...defaultTheme.fontFamily.sans],
        sans: ["var(--font-body)", ...defaultTheme.fontFamily.sans],
      },
      backdropBlur: {
        28: "28px",
      },
      backgroundImage: {
        "mesh-radiance":
          "radial-gradient(120% 120% at 0% 10%, rgba(0, 240, 255, 0.25) 0%, transparent 55%), radial-gradient(100% 100% at 100% 0%, rgba(176, 102, 255, 0.25) 0%, transparent 52%), linear-gradient(140deg, rgba(10, 10, 10, 0) 0%, rgba(21, 21, 21, 0.7) 45%, rgba(10, 10, 10, 0.9) 100%)",
      },
      boxShadow: {
        "glow-xl": "0 30px 120px rgba(0, 240, 255, 0.22)",
        "glow-inner": "inset 0 0 80px rgba(176, 102, 255, 0.2)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "80%, 100%": { transform: "scale(1.3)", opacity: "0" },
        },
      },
      animation: {
        "float-slow": "float-slow 16s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        "pulse-ring": "pulse-ring 2.8s ease-out infinite",
      },
      dropShadow: {
        neon: "0 0 24px rgba(0, 240, 255, 0.55)",
      },
      borderRadius: {
        "4xl": "32px",
        "5xl": "42px",
      },
    },
  },
  plugins: [],
};
export default config;
