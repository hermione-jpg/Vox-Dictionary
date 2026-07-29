import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#80A3B7",
        bg: "#F7F9FB",
        surface: "#FFFFFF",
        textPrimary: "#1F2933",
        textSecondary: "#5C6B73",
        border: "#D9E2EC",
        accent: "#80A3B7",
        success: "#5CB85C",
        warning: "#F5A623",
        error: "#E55353",
      },
      borderRadius: {
        vox: "18px",
        voxLg: "24px",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px rgba(31, 41, 51, 0.06)",
        softLg: "0 12px 40px rgba(31, 41, 51, 0.10)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.06)", opacity: "1" },
        },
        ripple: {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
        bar: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        drift: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        breathe: "breathe 2.4s ease-in-out infinite",
        ripple: "ripple 2s ease-out infinite",
        bar1: "bar 1.1s ease-in-out infinite",
        bar2: "bar 1.1s ease-in-out 0.15s infinite",
        bar3: "bar 1.1s ease-in-out 0.3s infinite",
        bar4: "bar 1.1s ease-in-out 0.45s infinite",
        drift: "drift 6s linear infinite",
        fadeUp: "fadeUp 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
