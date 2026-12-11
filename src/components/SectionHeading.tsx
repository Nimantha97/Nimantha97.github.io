import { RevealWords } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
}

export function SectionHeading({ index, label, title }: SectionHeadingProps) {
  return (
    <header className="mb-12 md:mb-16">
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-fg/20" />
        {label}
      </p>
      <h2 className="text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
        <RevealWords text={title} />
      </h2>
    </header>
  );
}
