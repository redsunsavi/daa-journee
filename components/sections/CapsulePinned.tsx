"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PRODUCTS } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/data/brand";

const PICKS = ["p01", "p07", "p10", "p08", "p19", "p03", "p11"];

export default function CapsulePinned() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-78%"]);

  const items = PICKS.map((id) => PRODUCTS.find((p) => p.id === id)!).filter(
    Boolean
  );

  return (
    <section
      ref={sectionRef}
      className="relative bg-bg"
      style={{ height: "260vh" }}
      aria-label="Капсула"
    >
      <div className="sticky top-0 h-screen flex flex-col overflow-hidden">
        <div className="container-x pt-24 md:pt-32 pb-10 flex items-end justify-between gap-6">
          <Reveal>
            <div>
              <div className="flex items-center gap-3 text-accent mb-4">
                <span className="text-[14px] leading-none">{BRAND.starOrnament}</span>
                <span className="red-tag">капсула SS·26</span>
              </div>
              <h2 className="h2 max-w-[20ch] lowercase">
                семь вещей, на которых <span className="em">держится</span> коллекция
              </h2>
            </div>
          </Reveal>
          <Link
            href="/catalog"
            className="hidden md:inline-flex caption text-fg/70 hover:text-fg"
          >
            Смотреть все →
          </Link>
        </div>

        <div className="flex-1 overflow-hidden">
          <motion.div style={{ x }} className="flex gap-6 md:gap-10 pl-[4vw]">
            {items.map((p, i) => (
              <Link
                key={p.id}
                href={`/product/${p.slug}`}
                className="group relative shrink-0 w-[78vw] md:w-[44vw] lg:w-[32vw] aspect-[3/4] bg-bg-alt overflow-hidden"
                data-cursor="view"
              >
                <Image
                  src={p.images[0]}
                  alt={p.name}
                  fill
                  sizes="(min-width: 1024px) 32vw, 78vw"
                  className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 caption text-bg mix-blend-difference">
                  №{String(i + 1).padStart(2, "0")}
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-bg mix-blend-difference">
                  <div>
                    <div className="text-base md:text-lg font-medium">{p.name}</div>
                    <div className="caption opacity-80 mt-1">
                      {p.price.toLocaleString("ru-RU")} ₽
                    </div>
                  </div>
                  {p.isNew && <span className="caption">New</span>}
                </div>
              </Link>
            ))}
          </motion.div>
        </div>

        <div className="container-x pb-6 caption text-fg-muted hidden md:block">
          ← scroll →
        </div>
      </div>
    </section>
  );
}
