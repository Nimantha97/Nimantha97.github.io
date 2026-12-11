import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";
import { jobs, profile, projects, sections } from "@/data/profile";

describe("page structure", () => {
  it("has exactly one h1 with the full name", () => {
    render(<App />);
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveAccessibleName(profile.name);
  });

  it("renders every section in the index with an h2", () => {
    const { container } = render(<App />);
    for (const s of sections) {
      const el = container.querySelector(`section#${s.id}`);
      expect(el, `section #${s.id}`).not.toBeNull();
      expect(within(el as HTMLElement).getByRole("heading", { level: 2 })).toBeInTheDocument();
    }
  });

  it("uses landmarks: header, main, footer", () => {
    render(<App />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("shows all jobs and projects from the data file", () => {
    render(<App />);
    for (const j of jobs) expect(screen.getByRole("heading", { name: new RegExp(j.company) })).toBeInTheDocument();
    for (const p of projects) expect(screen.getByRole("heading", { name: p.title })).toBeInTheDocument();
  });
});

describe("links and contact", () => {
  it("opens every external link in a new tab safely", () => {
    const { container } = render(<App />);
    const external = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')];
    expect(external.length).toBeGreaterThan(0);
    for (const a of external) {
      expect(a).toHaveAttribute("target", "_blank");
      expect(a.getAttribute("rel")).toContain("noopener");
    }
  });

  it("offers email, LinkedIn and GitHub, and does not publish a phone number", () => {
    const { container } = render(<App />);
    expect(container.querySelector(`a[href="mailto:${profile.email}"]`)).not.toBeNull();
    expect(container.querySelector(`a[href="${profile.linkedin}"]`)).not.toBeNull();
    expect(container.querySelector(`a[href="${profile.github}"]`)).not.toBeNull();
    expect(container.textContent).not.toMatch(/0713377806|\+94/);
    expect(container.querySelector("form")).toBeNull();
  });
});
