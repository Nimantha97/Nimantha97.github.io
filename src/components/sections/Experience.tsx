import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { jobs } from "@/data/profile";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="experience" className="scroll-mt-24 py-24 md:py-32">
      <SectionHeading index="02" label="Experience" title="Where I've shipped." />

      <ol ref={listRef} className="relative space-y-16 pl-8 md:pl-12">
        {/* Timeline track, and the aurora line that draws as you scroll */}
        <span aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-fg/10" />
        <motion.span
          aria-hidden
          className="absolute bottom-0 left-0 top-2 w-px origin-top bg-accent"
          style={{ scaleY: line }}
        />

        {jobs.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden
              className="absolute -left-8 top-2 h-px w-5 bg-accent md:-left-12 md:w-8"
            />
            <Reveal>
              <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
                {job.company}
                {job.note && <span className="ml-3 align-middle font-mono text-xs font-normal text-subtle">{job.note}</span>}
              </h3>

              <div className="mt-6 space-y-8">
                {job.roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <p className="font-medium text-fg">{role.title}</p>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">{role.period}</p>
                    </div>
                    <ul className="mt-3 space-y-3">
                      {role.points.map((p, i) => (
                        <li key={i} className="flex gap-3 leading-relaxed text-muted">
                          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-fg/30" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${job.company} stack`}>
                {job.stack.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
