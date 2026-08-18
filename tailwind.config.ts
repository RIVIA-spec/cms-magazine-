import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--brand-background)",
        foreground: "var(--brand-text)",
        muted: "var(--brand-muted-text)",
        primary: "var(--brand-primary)",
        secondary: "var(--brand-accent)",
        line: "rgba(185, 197, 208, 0.14)",
        card: "var(--brand-surface)",
        panel: "#0B1725",
        brandNavy: "var(--brand-secondary)",
        brandBlue: "var(--brand-primary)",
        brandCyan: "var(--brand-accent)",
        brandCream: "var(--brand-cream)"
      },
      boxShadow: {
        glow: "0 18px 48px rgba(9, 146, 194, 0.14)",
        editorial: "0 18px 42px rgba(0, 0, 0, 0.24)"
      },
      fontFamily: {
        sans: ["Alexandria Variable", "Alexandria", "Tahoma", "Arial", "sans-serif"]
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(9,146,194,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(9,146,194,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
