import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1240px",
      },
    },
    extend: {
      fontFamily: {
        display: ['"Instrument Serif"', "Georgia", "serif"],
        body: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        background: "var(--bg-primary)",
        surface: "var(--bg-surface)",
        subtle: "var(--bg-subtle)",
        foreground: "var(--text-primary)",
        secondary: {
          DEFAULT: "var(--bg-subtle)",
          foreground: "var(--text-secondary)",
        },
        muted: {
          DEFAULT: "var(--bg-subtle)",
          foreground: "var(--text-muted)",
        },
        accent: {
          DEFAULT: "var(--accent-primary)",
          hover: "var(--accent-hover)",
          foreground: "var(--accent-foreground)",
        },
        border: {
          DEFAULT: "var(--border-subtle)",
          strong: "var(--border-strong)",
        },
        status: {
          live: "var(--status-live)",
          danger: "var(--status-danger)",
        },
        ring: "var(--focus-ring)",
      },
      borderRadius: {
        sm: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      boxShadow: {
        overlay: "0 20px 50px -16px rgba(17, 18, 16, 0.28)",
      },
    },
  },
  plugins: [],
} satisfies Config;
