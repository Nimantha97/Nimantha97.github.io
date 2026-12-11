import { skills } from "@/data/profile";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24 md:py-32">
      <SectionHeading index="04" label="Skills" title="The toolkit." />
      <div className="grid gap-px overflow-hidden rounded-2xl border border-fg/[0.08] bg-fg/[0.08] sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.name} delay={(i % 2) * 0.08} y={16} className="bg-bg p-7 md:p-8">
            <h3 className="eyebrow mb-5 text-fg">{group.name}</h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
