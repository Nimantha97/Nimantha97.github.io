import { profile } from "@/data/profile";
import { ArrowUpRight } from "./Icons";
import { Reveal, RevealWords } from "./Reveal";

export function Contact() {
  const links = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
    { label: "Résumé", href: profile.cv },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-fg/[0.08]">
      <div aria-hidden className="aurora absolute -bottom-1/2 left-0 right-0 h-[80%] opacity-70" />
      <div className="relative mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
        <p className="eyebrow mb-8 flex items-center gap-3">
          <span className="text-accent">06</span>
          <span className="h-px w-8 bg-fg/20" />
          Contact
        </p>
        <h2 className="max-w-4xl text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">
          <RevealWords text="Have a data or AI problem worth shipping?" />
        </h2>

        <Reveal delay={0.15} className="mt-14">
          <p className="mb-4 text-muted">Email is the fastest way to reach me.</p>
          <a
            href={`mailto:${profile.email}`}
            className="link-line break-all font-display text-[clamp(1.5rem,4.6vw,4rem)] font-medium tracking-tight"
          >
            {profile.email}
          </a>
        </Reveal>

        <Reveal delay={0.25}>
          <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4 font-mono text-xs uppercase tracking-[0.16em]">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-line text-muted">
                  {l.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
