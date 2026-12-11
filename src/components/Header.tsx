import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { profile } from "@/data/profile";
import { onAnchorClick, scrollToTarget } from "@/lib/scroll";
import { cn } from "@/lib/utils";

export function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled ? "border-b border-fg/[0.06] bg-bg/75 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-6 md:px-10">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget(0);
          }}
          className="font-display text-lg font-semibold tracking-tight"
          aria-label={`${profile.name}, back to top`}
        >
          NG<span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-6 font-mono text-xs uppercase tracking-[0.16em]">
          <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="link-line text-muted">
            Résumé
          </a>
          <a
            href="#contact"
            onClick={onAnchorClick("#contact")}
            className="rounded-full border border-accent/40 px-4 py-2 text-accent transition-colors hover:bg-accent hover:text-bg"
          >
            Get in touch
          </a>
        </nav>
      </div>

      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
