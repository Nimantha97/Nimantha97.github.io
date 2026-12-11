// Polar Aurora palette. These hex values are the source of truth; index.css
// defines matching CSS variables and tests check the two stay in sync.
//
// 60%  polar night  -> page background and surfaces
// 30%  frost white  -> text, lines, secondary text
// 10%  aurora green -> accents only: links, active state, highlights, CTA

export const palette = {
  night: "#0B1426",
  nightRaised: "#101C33",
  frost: "#EEF2F6",
  frostMuted: "#A3AFC0",
  frostSubtle: "#7D8BA1",
  aurora: "#3DF5A6",
} as const;

export type PaletteKey = keyof typeof palette;

// Semantic roles mapped to palette entries. Components only use these roles
// (through Tailwind classes), never raw hex values.
export const roles = {
  bg: "night",
  surface: "nightRaised",
  fg: "frost",
  muted: "frostMuted",
  subtle: "frostSubtle",
  accent: "aurora",
} as const satisfies Record<string, PaletteKey>;

export type Role = keyof typeof roles;

// CSS variable name for each role, e.g. --c-bg
export const cssVar = (role: Role) => `--c-${role}`;

export const fonts = {
  display: "'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif",
  sans: "'Inter Variable', 'Inter', system-ui, sans-serif",
  mono: "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, monospace",
} as const;
