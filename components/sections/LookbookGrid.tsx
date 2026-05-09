"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { LOOKBOOK } from "@/data/lookbook";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/brand";

export default function LookbookGrid() {
  const items = LOOKBOOK.slice(0, 8);
  return (
    <section className="relative bg-bg py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="flex items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 text-accent mb-4">
                <span className="text-[14px] leading-none">{BRAND.starOrnament}</span>
                <span className="red-tag">лукбук</span>
              </div>
              <h2 className="h2 max-w-[20ch] lowercase">
                образы из <span className="em">мудборда</span> сезона
              </h2>
            </div>
            <Link
              href="/lookbook"
              className="hidden md:inline-flex caption hover:text-accent items-center gap-2"
            >
              Все образы <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {items.map((it, i) => {
            const span =
              it.span === "tall"
                ? "row-span-2 aspect-[3/4]"
                : it.span === "wide"
                ? "md:col-span-2 aspect-[16/10]"
                : "aspect-[1/1]";
            return (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className={`relative overflow-hidden bg-bg-alt ${span}`}
              >
                <Image
                  src={it.src}
                  alt={it.title}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-1000 ease-out-expo hover:scale-105"
                  data-cursor="view"
                />
                <div className="absolute bottom-3 left-3 caption text-bg mix-blend-difference">
                  {it.title}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
