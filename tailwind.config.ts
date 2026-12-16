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
        canvas: "var(--color-bg)",
        surface: {
          DEFAULT: "var(--color-surface)",
          subtle: "var(--color-surface-subtle)",
        },
        ink: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          muted: "var(--color-text-muted)",
        },
        line: "var(--color-border)",
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          tint: "var(--color-accent-tint)",
          foreground: "var(--color-accent-foreground)",
        },
        savings: {
          DEFAULT: "var(--color-success)",
          tint: "var(--color-success-tint)",
        },
        obsidian: {
          bg: "var(--color-dark-bg)",
          surface: "var(--color-dark-surface)",
          subtle: "var(--color-dark-surface-subtle)",
          text: "var(--color-dark-text)",
          secondary: "var(--color-dark-text-secondary)",
          muted: "var(--color-dark-text-muted)",
          border: "var(--color-dark-border)",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        card: "16px",
        input: "12px",
        pill: "999px",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
      },
      spacing: {
        "section-mobile": "72px",
        "section-desktop": "120px",
      },
      letterSpacing: {
        display: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
