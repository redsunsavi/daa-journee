"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import RotatingSticker from "@/components/ui/RotatingSticker";
import { RevealLines } from "@/components/ui/Reveal";
import { img } from "@/data/images";
import { BRAND } from "@/data/brand";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-bg"
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={img("hero-main", 2000, 2400)}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Кремовый scrim — плотнее в нижней половине под типографикой */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/30" />
      </motion.div>

      {/* Декоративная подпись под брендом */}
      <div className="absolute top-24 md:top-28 left-6 md:left-12 z-10 flex items-center gap-3 text-accent">
        <span className="text-[16px] leading-none">{BRAND.starOrnament}</span>
        <span className="red-tag">{BRAND.manifestoSubtitle}</span>
        <span className="text-[16px] leading-none">{BRAND.starOrnament}</span>
      </div>

      <motion.div
        style={{ y: titleY }}
        className="relative z-10 container-x flex flex-col justify-end min-h-[100svh] pb-12 md:pb-16 pt-32"
      >
        <div className="flex items-end justify-between gap-8">
          <div className="flex-1">
            <h1 className="h-display text-fg lowercase">
              <div>
                <RevealLines text="для тебя" baseDelay={0.05} stagger={0.05} />
              </div>
              <div className="em">
                <RevealLines text="сегодняшней." baseDelay={0.2} stagger={0.05} />
              </div>
              <div>
                <RevealLines text="и для тебя" baseDelay={0.4} stagger={0.05} />
              </div>
              <div className="em">
                <RevealLines text="маленькой." baseDelay={0.6} stagger={0.05} />
              </div>
            </h1>
          </div>

          <RotatingSticker
            text="нас носят · нас любят · мы свои"
            innerLabel={BRAND.starOrnament}
            size={140}
            speed="slow"
            className="hidden md:block text-fg shrink-0 bg-bg/70 backdrop-blur-sm rounded-full"
          />
        </div>

        <div className="mt-10 grid sm:grid-cols-12 gap-6 items-end">
          <p className="sm:col-span-6 max-w-md text-fg/85 leading-relaxed bg-bg/85 backdrop-blur-sm rounded-md px-4 py-3 sm:bg-transparent sm:backdrop-blur-0 sm:px-0 sm:py-0">
            Бренд для женщин, которые умеют&nbsp;мечтать. Базовый, но
            неожиданный гардероб. Ироничный комфорт без пафоса.
          </p>
          <div className="sm:col-span-6 flex flex-wrap gap-3 sm:justify-end">
            <MagneticButton href="/catalog" variant="solid" size="lg">
              Смотреть коллекцию
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="/stylist/ai" variant="outline" size="lg">
              AI-стилист
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
