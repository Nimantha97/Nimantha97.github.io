import { profile, sections } from "@/data/profile";
import { onAnchorClick, useActiveSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./Icons";

const ids = sections.map((s) => s.id);

/** Sticky left column for the split layout: section index plus quick links. */
export function SideIndex() {
  const active = useActiveSection(ids);

  return (
    <div className="sticky top-28 flex h-[calc(100svh-9rem)] flex-col justify-between py-24">
      <nav aria-label="Sections">
        <p className="eyebrow mb-8">Index</p>
        <ul className="space-y-4">
          {sections.map((s, i) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={onAnchorClick(`#${s.id}`)}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center gap-4 font-mono text-xs uppercase tracking-[0.16em]"
                >
                  <span className={cn("transition-colors", isActive ? "text-accent" : "text-subtle")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "h-px transition-all duration-500",
                      isActive ? "w-14 bg-accent" : "w-6 bg-fg/25 group-hover:w-10 group-hover:bg-fg/60",
                    )}
                  />
                  <span className={cn("transition-colors", isActive ? "text-fg" : "text-subtle group-hover:text-fg")}>
                    {s.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-3 font-mono text-xs uppercase tracking-[0.16em]">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-line text-muted">
          GitHub <ArrowUpRight className="h-3 w-3" />
        </a>
        <br />
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-line text-muted">
          LinkedIn <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
