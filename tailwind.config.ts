import type { Config } from "tailwindcss";

/**
 * Semantic tokens map to RGB-channel CSS variables declared in globals.css.
 * The theme toggle swaps those variables on <html data-theme="...">, so
 * components only ever reference semantic names (bg-base, text-fg, ...).
 */
const token = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    textColor: ({ theme }) => {
      const colors = { ...theme("colors") };
      delete colors.base;
      return colors;
    },
    extend: {
      colors: {
        base: token("--base"),
        elevated: token("--elevated"),
        fg: {
          DEFAULT: token("--fg"),
          muted: token("--fg-muted"),
          subtle: token("--fg-subtle"),
        },
        line: token("--line"),
        accent: {
          DEFAULT: token("--accent"),
          solid: token("--accent-solid"),
          hover: token("--accent-hover"),
          on: token("--on-accent"),
        },
        cyan: token("--cyan"),
        success: token("--success"),
        warning: token("--warning"),
        danger: token("--danger"),
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "var(--font-inter)",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
        heading: [
          "var(--font-display)",
          "var(--font-inter)",
          "-apple-system",
          "sans-serif",
        ],
        mono: ["var(--font-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.75rem, 6.2vw, 5.5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.04em", fontWeight: "600" },
        ],
        "display-lg": [
          "clamp(2.25rem, 4.6vw, 4rem)",
          { lineHeight: "1.02", letterSpacing: "-0.035em", fontWeight: "600" },
        ],
        "display-md": [
          "clamp(1.875rem, 3.2vw, 3rem)",
          { lineHeight: "1.08", letterSpacing: "-0.03em", fontWeight: "600" },
        ],
        "display-sm": [
          "clamp(1.5rem, 2.2vw, 2rem)",
          { lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "600" },
        ],
        "body-lg": ["clamp(1.0625rem, 1.2vw, 1.25rem)", { lineHeight: "1.65" }],
        label: ["0.75rem", { lineHeight: "1rem", letterSpacing: "0.12em" }],
      },
      maxWidth: {
        container: "1200px",
      },
      borderRadius: {
        sm: "10px",
        md: "14px",
        lg: "20px",
        xl: "28px",
      },
      boxShadow: {
        glass:
          "0 1px 0 0 rgb(0 0 0 / 0.45), 0 24px 48px -24px rgb(0 0 0 / 0.7), 0 8px 20px -12px rgb(0 0 0 / 0.5)",
        "glass-hover":
          "0 1px 0 0 rgb(0 0 0 / 0.45), 0 32px 64px -24px rgb(0 0 0 / 0.8), 0 0 0 1px rgb(165 148 255 / 0.12)",
        glow: "0 0 0 1px rgb(165 148 255 / 0.25), 0 12px 40px -8px rgb(99 83 242 / 0.55)",
        "glow-sm": "0 8px 24px -10px rgb(99 83 242 / 0.6)",
      },
      keyframes: {
        "aurora-a": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(6%, 8%, 0) scale(1.12)" },
        },
        "aurora-b": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1.05)" },
          "50%": { transform: "translate3d(-7%, 5%, 0) scale(0.95)" },
        },
        "aurora-c": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(0.98)" },
          "50%": { transform: "translate3d(4%, -7%, 0) scale(1.1)" },
        },
        marquee: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "pulse-dot": {
          "0%": { boxShadow: "0 0 0 0 rgb(var(--success) / 0.55)" },
          "70%": { boxShadow: "0 0 0 6px rgb(var(--success) / 0)" },
          "100%": { boxShadow: "0 0 0 0 rgb(var(--success) / 0)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -14px, 0) rotate(2deg)" },
        },
        "grid-drift": {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(56px, 56px, 0)" },
        },
        "grid-beam-x": {
          "0%": { transform: "translate3d(-60%, 0, 0)", opacity: "0" },
          "18%": { opacity: "1" },
          "82%": { opacity: "1" },
          "100%": { transform: "translate3d(60%, 0, 0)", opacity: "0" },
        },
        "grid-beam-y": {
          "0%": { transform: "translate3d(0, -60%, 0)", opacity: "0" },
          "18%": { opacity: "1" },
          "82%": { opacity: "1" },
          "100%": { transform: "translate3d(0, 60%, 0)", opacity: "0" },
        },
      },
      animation: {
        "aurora-a": "aurora-a 26s ease-in-out infinite",
        "aurora-b": "aurora-b 32s ease-in-out infinite",
        "aurora-c": "aurora-c 38s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 6s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2.2s ease-out infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
        "grid-drift": "grid-drift 22s linear infinite",
        "grid-beam-x": "grid-beam-x 14s ease-in-out infinite",
        "grid-beam-y": "grid-beam-y 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
