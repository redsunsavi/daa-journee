"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { VIDEOS } from "@/data/videos";
import { Reveal } from "@/components/ui/Reveal";

export default function VideoSlider() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="relative bg-bg-alt py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12">
            <div className="caption text-fg-muted mb-4">Видео от стилиста</div>
            <h2 className="h2 max-w-[20ch]">
              <span className="italic">Короткие</span> уроки про базу
            </h2>
          </div>
        </Reveal>

        <div className="-mx-[4vw] overflow-x-auto pb-4">
          <div className="flex gap-4 px-[4vw] snap-x snap-mandatory">
            {VIDEOS.map((v, i) => (
              <motion.button
                key={v.id}
                onClick={() => setActive(v.youtubeId)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="group relative shrink-0 w-[80vw] md:w-[44vw] lg:w-[32vw] aspect-video bg-fg overflow-hidden snap-start text-left"
                data-cursor="view"
                aria-label={`Смотреть: ${v.title}`}
              >
                <Image
                  src={v.cover}
                  alt={v.title}
                  fill
                  sizes="(min-width: 1024px) 32vw, 80vw"
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-fg/20 group-hover:bg-fg/35 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-bg/95 text-fg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <Play size={20} fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-bg">
                  <span className="text-base font-medium">{v.title}</span>
                  <span className="caption opacity-80">{v.duration}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[80] bg-fg/90 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="absolute top-6 right-6 text-bg"
              onClick={() => setActive(null)}
              aria-label="Закрыть"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-5xl aspect-video bg-fg"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${active}?autoplay=1`}
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="w-full h-full"
                title="Видео"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
