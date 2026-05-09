"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import RotatingSticker from "@/components/ui/RotatingSticker";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/data/brand";

const CHIPS = [
  ["повседневный", "повод"],
  ["работа", "повод"],
  ["свидание", "повод"],
  ["вечеринка", "повод"],
  ["минимализм", "стиль"],
  ["streetwear", "стиль"],
  ["романтика", "стиль"],
  ["тёплая палитра", "цвет"],
  ["холодная палитра", "цвет"],
  ["акценты", "цвет"]
];

export default function AIPreview() {
  return (
    <section className="relative bg-fg text-bg py-28 md:py-40 overflow-hidden">
      {/* Декор: одиночный sticker, утоплен внутри overflow-hidden, никаких
          пересечений с CTA */}
      <div className="absolute -right-12 top-16 text-bg/20 pointer-events-none hidden md:block">
        <RotatingSticker
          text="ai stylist · daa.journée"
          size={240}
          speed="slow"
          innerLabel={BRAND.starOrnament}
        />
      </div>

      <div className="container-x relative z-10 max-w-4xl">
        <Reveal>
          <div className="flex items-center gap-3 text-accent mb-6">
            <Sparkles size={14} />
            <span className="red-tag">ai-стилист daa.journée</span>
          </div>
        </Reveal>

        <h2 className="h-display lowercase max-w-[16ch]">
          не знаешь, <span className="em">что выбрать</span>?
        </h2>

        <Reveal delay={0.15}>
          <p className="mt-8 max-w-xl text-bg/80 text-lg leading-relaxed">
            7 коротких вопросов — повод, сезон, силуэт, палитра, бюджет.
            Алгоритм оценит образы по 11 критериям и подберёт лучший
            с обоснованием.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2 max-w-3xl">
          {CHIPS.map((c, i) => (
            <motion.div
              key={c[0]}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 + i * 0.04, duration: 0.5 }}
            >
              <Link
                href="/stylist/ai"
                className="inline-flex items-center gap-2 border border-bg/30 hover:border-bg hover:bg-bg hover:text-fg rounded-full px-4 py-1.5 caption text-bg/85 transition-colors"
                data-cursor="link"
              >
                <span className="text-bg/45 group-hover:text-fg/45">/</span>
                {c[0]}
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row md:items-center gap-4">
          <MagneticButton
            href="/stylist/ai"
            variant="solid"
            size="lg"
            className="!bg-bg !text-fg hover:!bg-accent hover:!text-bg"
          >
            Подобрать образ
            <ArrowRight size={16} />
          </MagneticButton>
          <span className="caption text-bg/55">~ 60 секунд · 7 шагов</span>
        </div>
      </div>
    </section>
  );
}
