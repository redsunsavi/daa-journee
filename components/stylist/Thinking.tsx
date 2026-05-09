"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const STAGES = [
  "Считываю ответы",
  "Сверяю силуэт",
  "Подбираю палитру",
  "Считаю баланс гардероба",
  "Балансирую бюджет",
  "Финализирую образ"
];

export default function Thinking({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const total = STAGES.length;
    const id = setInterval(() => {
      setStage((s) => {
        const next = s + 1;
        if (next >= total) {
          clearInterval(id);
          setTimeout(onDone, 350);
          return total - 1;
        }
        return next;
      });
    }, 380);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <motion.div
      className="min-h-[100svh] flex items-center justify-center bg-fg text-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="container-x text-center">
        <div className="caption text-bg/50 mb-6">daa.journée · AI-стилист</div>
        <div className="display text-[clamp(40px,7vw,96px)] leading-[1]">
          Подбираю
          <span className="italic"> образ </span>
          <span className="inline-flex gap-1 align-middle">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="inline-block w-2 h-2 rounded-full bg-bg"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{
                  duration: 1.1,
                  delay: i * 0.18,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            ))}
          </span>
        </div>

        <div className="mt-12 max-w-md mx-auto space-y-2 text-left">
          {STAGES.map((s, i) => (
            <motion.div
              key={s}
              animate={{
                opacity: i <= stage ? 1 : 0.25,
                x: i === stage ? 0 : 0
              }}
              transition={{ duration: 0.4 }}
              className="flex items-center justify-between py-2 border-b border-bg/15"
            >
              <span className="text-sm text-bg/85">
                {String(i + 1).padStart(2, "0")} · {s}
              </span>
              <span className="caption text-bg/55">
                {i < stage ? "✓" : i === stage ? "···" : ""}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
