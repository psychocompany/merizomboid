import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bunker: "#0d0f0b",
        paper: "#d7c9a1",
        paperDark: "#b9aa7e",
        blood: "#9b1c1c",
        rust: "#b35f2a",
        moss: "#5f6f42",
        ash: "#c4b996",
      },
      boxShadow: {
        dossier: "0 30px 80px rgba(0,0,0,.55), inset 0 0 60px rgba(56,35,17,.18)",
        glow: "0 0 40px rgba(155,28,28,.22)",
      },
      keyframes: {
        printIn: {
          "0%": { opacity: "0", transform: "translateY(18px) rotate(-.35deg) scale(.98)", filter: "blur(4px)" },
          "100%": { opacity: "1", transform: "translateY(0) rotate(-.35deg) scale(1)", filter: "blur(0)" }
        },
        radioFlicker: {
          "0%, 100%": { opacity: ".95" },
          "12%": { opacity: ".68" },
          "16%": { opacity: "1" },
          "44%": { opacity: ".78" },
          "48%": { opacity: ".96" }
        },
        pulseWarn: {
          "0%, 100%": { opacity: ".8" },
          "50%": { opacity: "1" }
        }
      },
      animation: {
        printIn: "printIn .55s ease-out both",
        radioFlicker: "radioFlicker 1.8s steps(5,end) infinite",
        pulseWarn: "pulseWarn 1.4s ease-in-out infinite"
      }
    },
  },
  plugins: [],
};

export default config;
