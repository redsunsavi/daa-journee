"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import RotatingSticker from "@/components/ui/RotatingSticker";
import { RevealLines } from "@/components/ui/Reveal";

export default function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="min-h-[100svh] flex flex-col justify-center pt-32 pb-24 relative overflow-hidden">
      <div className="absolute -right-12 top-32 text-fg/30 hidden md:block">
        <RotatingSticker
          text="11 алгоритмов · ai stylist"
          size={260}
          speed="slow"
          innerLabel="✦"
        />
      </div>
      <div className="absolute -left-16 bottom-12 text-fg/20 hidden lg:block">
        <RotatingSticker
          text="curated for you"
          size={200}
          speed="reverse"
          innerLabel="✿"
        />
      </div>

      <div className="container-x relative">
        <div className="caption text-fg-muted mb-6 inline-flex items-center gap-2">
          <Sparkles size={14} /> AI-стилист daa.journée
        </div>

        <h1 className="h-display max-w-[14ch]">
          <span className="block">
            <RevealLines text="Подберём" />
          </span>
          <span className="block italic">
            <RevealLines text="готовый образ" stagger={0.06} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-10 max-w-xl text-lg leading-relaxed text-fg/85"
        >
          7 коротких вопросов — повод, сезон, силуэт, палитра, бюджет. Алгоритм
          оценит образы по 11 критериям и подберёт лучший с обоснованием.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="mt-12 flex flex-wrap gap-3 items-center"
        >
          <MagneticButton onClick={onStart} variant="solid" size="lg">
            Начать тест
            <ArrowRight size={16} />
          </MagneticButton>
          <span className="caption text-fg-muted">~ 60 секунд</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 text-fg-muted"
        >
          {[
            ["01", "Повод"],
            ["02", "Сезон"],
            ["03", "Стиль"],
            ["04", "Палитра"],
            ["05", "Силуэт"],
            ["06", "Гардероб"],
            ["07", "Бюджет"]
          ].map(([n, label]) => (
            <div key={n} className="flex items-baseline gap-3">
              <span className="text-fg/30 text-sm">{n}</span>
              <span className="text-fg">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
