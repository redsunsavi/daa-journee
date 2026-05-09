"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import RotatingSticker from "@/components/ui/RotatingSticker";
import { BRAND } from "@/data/brand";

const TEXT =
  "Жила-была маленькая Катя — девочка с верой в чудеса. Она обещала себе вырасти и обязательно стать счастливой. Этот бренд — мост между той девочкой и целостной личностью, которой ты стала сегодня.";

const EM_RANGE: [number, number] = [3, 5]; // делаем «маленькая Катя» в italic

export default function Manifest() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const stickerY = useTransform(scrollYProgress, [0, 1], [80, -100]);

  const words = TEXT.split(" ");

  return (
    <section
      ref={ref}
      className="relative bg-bg-alt py-32 md:py-48 overflow-hidden"
    >
      {/* Sticker — поднят над текстом по z-index, чтобы не проваливался */}
      <motion.div
        style={{ y: stickerY }}
        className="absolute right-6 top-12 md:right-16 md:top-20 text-fg z-10 will-change-transform"
      >
        <RotatingSticker
          text="философия и идея бренда"
          size={150}
          speed="slower"
          innerLabel={BRAND.starOrnament}
        />
      </motion.div>

      <div className="container-x relative">
        <div className="flex items-center gap-3 text-accent mb-12">
          <span className="text-[16px] leading-none">{BRAND.starOrnament}</span>
          <span className="red-tag">философия и идея</span>
        </div>

        <p className="display-sans text-[clamp(28px,4.6vw,72px)] leading-[1.05] tracking-[-0.025em] max-w-[18ch] md:max-w-[22ch]">
          {words.map((w, i) => {
            const inEm = i >= EM_RANGE[0] && i <= EM_RANGE[1];
            return (
              <span key={i}>
                <motion.span
                  initial={{ opacity: 0.15 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-20% 0px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.02,
                    ease: "easeOut"
                  }}
                  className={
                    inEm ? "accent-italic text-accent-soft" : "inline"
                  }
                >
                  {w}
                </motion.span>
                {i < words.length - 1 ? " " : ""}
              </span>
            );
          })}
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl">
          {[
            ["✢", "Ироничный", "и лаконичный комфорт"],
            ["✢", "Базовый", "но неожиданный"],
            ["✢", "Дерзкий", "и в меру sexy"]
          ].map(([orn, h, t], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.7 }}
              className="border-t border-line pt-5"
            >
              <span className="text-accent text-base">{orn}</span>
              <div className="mt-2 text-xl">
                <span className="display-sans">{h}</span>{" "}
                <span className="accent-italic text-fg-muted">{t}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
