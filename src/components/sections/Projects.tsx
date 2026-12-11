import type { PointerEvent } from "react";
import { projects, type Project } from "@/data/profile";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "../Icons";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

// Track the pointer so the card's faint aurora spotlight follows it.
const trackPointer = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      onPointerMove={trackPointer}
      className="group relative overflow-hidden rounded-2xl border border-fg/[0.08] bg-surface/50 p-7 transition-colors duration-500 hover:border-accent/30 md:p-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), rgb(var(--c-accent) / 0.07), transparent 45%)",
        }}
      />

      <div className="relative">
        <div className="eyebrow flex items-center justify-between">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span className={cn("flex items-center gap-2", project.kind === "Production" && "text-accent")}>
            <span
              aria-hidden
              className={cn("h-1.5 w-1.5 rounded-full", project.kind === "Production" ? "bg-accent" : "bg-fg/30")}
            />
            {project.kind}
          </span>
        </div>

        <h3 className="mt-6 text-2xl font-medium tracking-tight md:text-[2rem] md:leading-tight">{project.title}</h3>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg/85">{project.summary}</p>

        <ul className="mt-6 space-y-2.5">
          {project.points.map((p, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-muted">
              <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-fg/30" />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-6 border-t border-fg/[0.08] pt-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label={`${project.title} stack`}>
            {project.stack.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          {project.links.length > 0 && (
            <div className="flex shrink-0 gap-6 font-mono text-xs uppercase tracking-[0.16em]">
              {project.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-line">
                  {l.label}
                  <ArrowUpRight className="h-3 w-3" />
                  <span className="sr-only">: {project.title}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24 md:py-32">
      <SectionHeading index="03" label="Projects" title="Selected work." />
      <div className="space-y-6">
        {projects.map((p, i) => (
          <Reveal key={p.title} y={40}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
