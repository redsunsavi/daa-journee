"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

const make = (y: number, delay: number): Variants => ({
  hidden: { opacity: 0, y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }
  }
});

export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
  once = true
}: Props) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
      variants={make(y, delay)}
    >
      {children}
    </motion.div>
  );
}

type LinesProps = {
  text: string;
  className?: string;
  lineClassName?: string;
  stagger?: number;
  baseDelay?: number;
};

// Делит текст по словам с лёгкой fade-in анимацией. Слова всегда видны
// на y=0; reveal — только opacity, чтобы parallax-обёртки и hydration
// не оставляли текст за пределами clip-mask.
export function RevealLines({
  text,
  className,
  lineClassName,
  stagger = 0.04,
  baseDelay = 0
}: LinesProps) {
  const words = text.split(" ");
  return (
    <span className={clsx("inline", className)} aria-label={text}>
      {words.map((w, i) => (
        <span key={i}>
          <motion.span
            className={clsx("inline-block", lineClassName)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
              delay: baseDelay + i * stagger
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
