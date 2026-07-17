import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          cyan: "#00F5FF",
          purple: "#6C63FF",
          navy: "#111827",
          deep: "#0F172A"
        }
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(0,245,255,0.14)"
      }
    }
  },
  plugins: []
};

export default config;
