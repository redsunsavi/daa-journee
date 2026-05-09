"use client";

import { motion } from "framer-motion";

export default function ProgressBar({
  step,
  total
}: {
  step: number;
  total: number;
}) {
  const pct = (step / total) * 100;
  return (
    <div className="fixed top-0 left-0 right-0 z-40 h-[2px] bg-line/60">
      <motion.div
        className="h-full bg-fg origin-left"
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}
