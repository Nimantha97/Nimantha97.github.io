import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { stats } from "@/data/profile";
import { ease } from "@/lib/motion";
import { Reveal } from "./Reveal";

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = String(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease,
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} aria-hidden>
      0
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="Highlights" className="relative border-y border-fg/[0.08]">
      <ul className="grid grid-cols-2 gap-px bg-fg/[0.08] lg:grid-cols-4">
        {stats.map((s, i) => (
          <li key={s.label} className="bg-bg px-6 py-10 md:px-10 md:py-14">
            <Reveal delay={i * 0.08} y={16}>
              <p className="font-display text-5xl font-medium tracking-tight md:text-6xl">
                <span className="sr-only">
                  {s.value}
                  {s.suffix}
                </span>
                <Counter value={s.value} />
                <span aria-hidden className="text-accent">
                  {s.suffix}
                </span>
              </p>
              <p className="mt-3 max-w-[16rem] text-sm leading-snug text-muted">{s.label}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
