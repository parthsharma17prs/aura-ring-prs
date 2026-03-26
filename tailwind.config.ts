import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Aura Ring Design System - The Luminous Void
        background: "#000000",
        surface: {
          DEFAULT: "#131313",
          dim: "#131313",
          bright: "#393939",
        },
        "surface-container": {
          lowest: "#0e0e0e",
          low: "#1b1b1b",
          DEFAULT: "#1f1f1f",
          high: "#2a2a2a",
          highest: "#353535",
        },
        "surface-variant": "#353535",
        // Aura Gradient Colors
        primary: {
          DEFAULT: "#a1cde3",
          fixed: "#bee9ff",
          "fixed-dim": "#a1cde3",
          container: "#000000",
        },
        secondary: {
          DEFAULT: "#ddb8ff",
          fixed: "#f0dbff",
          "fixed-dim": "#ddb8ff",
          container: "#62259b",
        },
        tertiary: {
          DEFAULT: "#c6c6c7",
          fixed: "#e2e2e2",
          "fixed-dim": "#c6c6c7",
          container: "#000000",
        },
        // Text Colors
        "on-surface": {
          DEFAULT: "#e2e2e2",
          variant: "#cfc4c5",
        },
        "on-primary": {
          DEFAULT: "#003546",
          fixed: "#001f2a",
          "fixed-variant": "#1e4c5f",
          container: "#507b8f",
        },
        "on-secondary": {
          DEFAULT: "#490081",
          fixed: "#2c0051",
          "fixed-variant": "#62259b",
          container: "#d1a1ff",
        },
        "on-tertiary": {
          DEFAULT: "#2f3131",
          fixed: "#1a1c1c",
          "fixed-variant": "#454747",
          container: "#747576",
        },
        // Outline
        outline: {
          DEFAULT: "#988e90",
          variant: "#4c4546",
        },
        // Utility
        error: {
          DEFAULT: "#ffb4ab",
          container: "#93000a",
        },
        "on-error": {
          DEFAULT: "#690005",
          container: "#ffdad6",
        },
        "surface-tint": "#a1cde3",
        "inverse-surface": "#e2e2e2",
        "inverse-on-surface": "#303030",
        "inverse-primary": "#396477",
      },
      fontFamily: {
        headline: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        body: ["var(--font-manrope)", "Manrope", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        "2xl": "0.75rem",
        full: "9999px",
      },
      letterSpacing: {
        display: "0.05em",
        label: "0.1em",
        wide: "0.2em",
        wider: "0.3em",
        widest: "0.4em",
      },
      backdropBlur: {
        glass: "20px",
      },
      boxShadow: {
        // Ambient shadows for floating glass cards
        ambient: "0 20px 40px rgba(0, 0, 0, 0.6)",
        // Glow accents
        "glow-primary": "0 0 60px 10px rgba(161, 205, 227, 0.15), 0 0 100px 20px rgba(221, 184, 255, 0.1)",
        "glow-primary-sm": "0 0 30px 5px rgba(161, 205, 227, 0.2)",
        "glow-secondary": "0 0 60px 10px rgba(221, 184, 255, 0.15)",
        // Button hover glow
        "button-glow": "0 0 20px rgba(161, 205, 227, 0.4)",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "28": "7rem",
        "30": "7.5rem",
        "34": "8.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
