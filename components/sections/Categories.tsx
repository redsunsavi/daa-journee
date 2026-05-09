"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/data/brand";

export default function Categories() {
  return (
    <section className="relative bg-bg py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <div className="flex items-end justify-between mb-12 md:mb-16 gap-6">
            <div>
              <div className="flex items-center gap-3 text-accent mb-4">
                <span className="text-[14px] leading-none">{BRAND.starOrnament}</span>
                <span className="red-tag">коллекции</span>
              </div>
              <h2 className="h2 max-w-[18ch] lowercase">
                для тебя <span className="em">сегодняшней</span>.
                <br />
                и для тебя <span className="em">маленькой</span>.
              </h2>
            </div>
            <Link
              href="/catalog"
              className="hidden md:inline-flex items-center gap-2 caption hover:text-accent transition-colors"
              data-cursor="link"
            >
              Все товары
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {CATEGORIES.map((c, i) => (
            <motion.div
              key={c.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/catalog/${c.slug}`}
                className="group relative block aspect-[4/5] md:aspect-[5/6] overflow-hidden bg-bg-alt"
                data-cursor="view"
              >
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-fg/55 via-fg/10 to-transparent opacity-90" />
                <div className="absolute top-4 left-4 text-bg/80">
                  <span className="text-[14px] leading-none">{BRAND.starOrnament}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-bg flex items-end justify-between gap-4">
                  <div>
                    <div className="caption text-bg/70 mb-2">{c.subtitle}</div>
                    <h3 className="display-sans text-[clamp(36px,5vw,72px)] leading-none lowercase">
                      {c.title}
                    </h3>
                  </div>
                  <div className="caption text-bg/80">
                    {c.count} позиций
                    <ArrowUpRight size={14} className="inline ml-2" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
