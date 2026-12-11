import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { palette, roles } from "@/theme/tokens";
import { blend, contrast, hexToRgb, luminance, rgbToHex, type RGB } from "./color";

const root = resolve(__dirname, "../..");
const css = readFileSync(join(root, "src/index.css"), "utf8");

const color = (role: keyof typeof roles) => palette[roles[role]];

describe("palette contrast (WCAG 2.1)", () => {
  const AA = 4.5;
  const AAA = 7;

  it("primary text on the background meets AAA", () => {
    expect(contrast(color("fg"), color("bg"))).toBeGreaterThanOrEqual(AAA);
  });

  it.each(["muted", "subtle", "accent"] as const)("%s text on the background meets AA", (role) => {
    expect(contrast(color(role), color("bg"))).toBeGreaterThanOrEqual(AA);
  });

  it.each(["fg", "muted", "subtle", "accent"] as const)("%s text on raised surfaces meets AA", (role) => {
    expect(contrast(color(role), color("surface"))).toBeGreaterThanOrEqual(AA);
  });

  it("dark text on the aurora button (hover state, selection) meets AAA", () => {
    expect(contrast(color("bg"), color("accent"))).toBeGreaterThanOrEqual(AAA);
  });

  it("project summary text (fg at 85%) still meets AAA on surfaces", () => {
    const surfaceOnBg = blend(color("surface"), color("bg"), 0.5); // bg-surface/50
    expect(contrast(blend(color("fg"), surfaceOnBg, 0.85), surfaceOnBg)).toBeGreaterThanOrEqual(AAA);
  });
});

describe("palette structure", () => {
  it("text roles form a clear hierarchy: fg > muted > subtle", () => {
    const bg = color("bg");
    const [fg, muted, subtle] = (["fg", "muted", "subtle"] as const).map((r) => contrast(color(r), bg));
    expect(fg).toBeGreaterThan(muted);
    expect(muted).toBeGreaterThan(subtle);
  });

  it("the raised surface is distinguishable from the background but stays dark", () => {
    const bgL = luminance(hexToRgb(color("bg")));
    const sL = luminance(hexToRgb(color("surface")));
    expect(sL).toBeGreaterThan(bgL);
    expect(contrast(color("surface"), color("bg"))).toBeLessThan(1.4);
  });

  it("the accent is the only saturated colour in the palette", () => {
    const saturation = (hex: string) => {
      const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      return max === 0 ? 0 : (max - min) / max;
    };
    const accent = saturation(color("accent"));
    for (const role of ["fg", "muted", "subtle"] as const) {
      expect(saturation(color(role))).toBeLessThan(accent / 2);
    }
  });
});

describe("CSS variables match the design tokens", () => {
  const vars = Object.fromEntries(
    [...css.matchAll(/--c-([a-z]+):\s*(\d+)\s+(\d+)\s+(\d+);/g)].map((m) => [
      m[1],
      rgbToHex([Number(m[2]), Number(m[3]), Number(m[4])] as RGB),
    ]),
  );

  it.each(Object.keys(roles) as (keyof typeof roles)[])("--c-%s equals its token", (role) => {
    expect(vars[role]).toBe(color(role));
  });

  it("defines no colour variables that are missing from the tokens", () => {
    expect(Object.keys(vars).sort()).toEqual(Object.keys(roles).sort());
  });
});

describe("styling discipline in components", () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) {
        if (name !== "test") walk(p);
      } else if (/\.tsx$/.test(name)) files.push(p);
    }
  };
  walk(join(root, "src"));
  const sources = files.map((f) => ({ file: f.replace(root, ""), text: readFileSync(f, "utf8") }));

  it("finds component files to check", () => {
    expect(sources.length).toBeGreaterThan(5);
  });

  it("uses no raw hex colours in components", () => {
    const offenders = sources.filter((s) => /#[0-9a-fA-F]{6}\b/.test(s.text));
    expect(offenders.map((s) => s.file)).toEqual([]);
  });

  it("uses no default Tailwind palette colours (only theme roles)", () => {
    const tw =
      /\b(?:text|bg|border|ring|from|to|via|fill|stroke|outline|divide|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black)\b/;
    const offenders = sources.filter((s) => tw.test(s.text)).map((s) => s.file);
    expect(offenders).toEqual([]);
  });

  it("keeps the aurora accent to a small share of colour utilities (60/30/10 rule)", () => {
    const all = sources.flatMap((s) => s.text.match(/\b(?:text|bg|border|divide|outline)-(?:bg|surface|fg|muted|subtle|accent)\b/g) ?? []);
    const accent = all.filter((c) => c.endsWith("-accent"));
    const share = accent.length / all.length;
    expect(all.length).toBeGreaterThan(20);
    expect(share).toBeLessThanOrEqual(0.2);
  });

  it("ships no raster images", () => {
    const offenders = sources.filter((s) => /<img\b|\.(png|jpe?g|webp|gif)["']/.test(s.text)).map((s) => s.file);
    expect(offenders).toEqual([]);
  });
});
