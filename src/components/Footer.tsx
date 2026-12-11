import { profile } from "@/data/profile";
import { scrollToTarget } from "@/lib/scroll";

export function Footer() {
  return (
    <footer className="border-t border-fg/[0.08]">
      <div className="mx-auto flex max-w-page flex-col gap-4 px-6 py-8 font-mono text-xs uppercase tracking-[0.14em] text-subtle md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Designed & built by me · React, Tailwind, Framer Motion</p>
        <button type="button" onClick={() => scrollToTarget(0)} className="link-line w-fit uppercase text-subtle">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
