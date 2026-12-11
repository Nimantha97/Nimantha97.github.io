import { profile } from "@/data/profile";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function About() {
  const [lead, ...rest] = profile.summary;
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-32">
      <SectionHeading index="01" label="About" title="Production AI, end to end." />
      <Reveal>
        <p className="max-w-3xl text-xl leading-relaxed text-fg md:text-2xl">{lead}</p>
      </Reveal>
      <div className="mt-8 grid max-w-3xl gap-6 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={i} delay={0.1 + i * 0.08}>
            <p className="leading-relaxed text-muted">{p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
