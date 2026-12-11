import { achievements, education } from "@/data/profile";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-24 md:py-32">
      <SectionHeading index="05" label="Education" title="Education & recognition." />

      <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Reveal>
          <div className="rounded-2xl border border-fg/[0.08] bg-surface/50 p-7 md:p-9">
            <p className="eyebrow">{education.period}</p>
            <h3 className="mt-5 text-2xl font-medium leading-snug tracking-tight">{education.degree}</h3>
            <p className="mt-2 text-muted">{education.school}</p>
            <div className="mt-10 flex items-baseline gap-3 border-t border-fg/[0.08] pt-6">
              <span className="font-display text-5xl font-medium tracking-tight text-accent">
                {education.gpa.split(" ")[0]}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">GPA / 4.0</span>
            </div>
          </div>
        </Reveal>

        <ol className="divide-y divide-fg/[0.08] border-y border-fg/[0.08]">
          {achievements.map((a, i) => (
            <li key={a.title}>
              <Reveal delay={i * 0.06} y={14} className="flex gap-6 py-6">
                <span className="pt-1 font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-sans text-base font-medium text-fg">{a.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{a.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
