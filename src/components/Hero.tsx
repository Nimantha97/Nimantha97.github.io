import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/profile";
import { ease } from "@/lib/motion";
import { onAnchorClick } from "@/lib/scroll";
import { ArrowDown } from "./Icons";
import { RevealWords } from "./Reveal";

/**
 * Pinned hero. The section is taller than the viewport; its content sticks
 * while you scroll, the two name lines drift apart and the block fades out.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const still = (v: number) => (reduce ? v : undefined);
  const firstX = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const lastX = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0.35, 0.85], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const auroraY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const auroraOpacity = useTransform(scrollYProgress, [0, 0.5], [0.7, 1]);

  return (
    <section ref={ref} id="top" aria-label="Introduction" className="relative h-[170vh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div aria-hidden className="grid-lines absolute inset-0" />
        <motion.div
          aria-hidden
          className="aurora absolute -inset-x-1/4 top-1/4 h-[70vh]"
          style={{ y: still(0) ?? auroraY, opacity: still(0.8) ?? auroraOpacity }}
        />

        <motion.div
          className="relative mx-auto flex w-full max-w-page flex-1 flex-col justify-end px-6 pb-[14vh] md:px-10"
          style={{ opacity: still(1) ?? fade, scale: still(1) ?? scale }}
        >
          <motion.p
            className="eyebrow mb-8 flex flex-wrap items-center gap-x-3 gap-y-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {profile.role} · Dialog Axiata · {profile.location}
          </motion.p>

          <h1 className="font-display text-[clamp(3.6rem,15vw,13.5rem)] font-semibold leading-[0.86] tracking-tightest">
            <span className="sr-only">{profile.name}</span>
            <motion.span aria-hidden className="block" style={{ x: still(0) ?? firstX }}>
              <RevealWords text={profile.firstName} onMount delay={0.1} />
            </motion.span>
            <motion.span aria-hidden className="block pl-[8vw]" style={{ x: still(0) ?? lastX }}>
              <RevealWords text={profile.lastName} onMount delay={0.25} />
              <span className="text-accent">.</span>
            </motion.span>
          </h1>

          <motion.div
            className="mt-12 grid gap-8 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
          >
            <p className="text-lg leading-relaxed text-muted md:text-xl">{profile.statement}</p>
            <ul className="flex flex-wrap gap-2 md:justify-end" aria-label="Focus areas">
              {profile.focus.map((f) => (
                <li key={f} className="chip">
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <a
          href="#about"
          onClick={onAnchorClick("#about")}
          className="eyebrow absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 transition-colors hover:text-accent"
        >
          Scroll <ArrowDown className="h-3 w-3 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
