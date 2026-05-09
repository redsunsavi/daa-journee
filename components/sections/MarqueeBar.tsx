"use client";

import Marquee from "@/components/ui/Marquee";
import { MARQUEE_TAGS, BRAND } from "@/data/brand";

export default function MarqueeBar() {
  return (
    <section className="relative bg-bg border-y border-line py-8 md:py-12 overflow-hidden">
      <Marquee duration={42}>
        {MARQUEE_TAGS.map((t, i) => (
          <span key={i} className="display-sans text-[clamp(40px,7vw,120px)] leading-none lowercase">
            <span className="text-fg">{t}</span>
            <span className="mx-8 text-accent">{BRAND.starOrnament}</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
