import Lenis from "lenis";
import { useEffect, useState, type MouseEvent } from "react";

let lenis: Lenis | null = null;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Starts Lenis smooth scrolling unless the user prefers reduced motion. */
export function useSmoothScroll() {
  useEffect(() => {
    if (import.meta.env.MODE === "test" || prefersReducedMotion()) return;
    lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}

const HEADER_OFFSET = -88;

/** Scrolls to a selector ("#about") or a pixel position, through Lenis when active. */
export function scrollToTarget(target: string | number) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === "string" ? HEADER_OFFSET : 0 });
    return;
  }
  const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior });
  }
}

/** Click handler for in-page anchors that keeps the href working without JS. */
export const onAnchorClick = (hash: string) => (e: MouseEvent) => {
  e.preventDefault();
  scrollToTarget(hash);
};

/** Returns the id of the section currently in the middle band of the viewport. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
