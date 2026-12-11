import type { Config } from "tailwindcss";

// Colors resolve to CSS variables holding "R G B" channels (see index.css),
// so opacity modifiers like `text-fg/60` work.
const role = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: role("bg"),
        surface: role("surface"),
        fg: role("fg"),
        muted: role("muted"),
        subtle: role("subtle"),
        accent: role("accent"),
      },
      fontFamily: {
        display: ["Space Grotesk Variable", "Space Grotesk", "system-ui", "sans-serif"],
        sans: ["Inter Variable", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono Variable", "JetBrains Mono", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "76rem",
      },
      letterSpacing: {
        tightest: "-0.055em",
      },
    },
  },
  plugins: [],
} satisfies Config;
