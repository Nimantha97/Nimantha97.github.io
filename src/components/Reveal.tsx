import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ease, inViewOnce } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/** Fades and lifts its children in once they scroll into view. */
export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inViewOnce}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

interface RevealWordsProps {
  text: string;
  className?: string;
  delay?: number;
  /** Animate on mount instead of on scroll (used in the hero). */
  onMount?: boolean;
}

/** Slides each word up from behind a mask. Screen readers get the plain text. */
export function RevealWords({ text, className, delay = 0, onMount = false }: RevealWordsProps) {
  const words = text.split(" ");
  const trigger = onMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: inViewOnce };

  return (
    <motion.span
      className={className}
      initial="hide"
      {...trigger}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hide: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.9, ease }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
