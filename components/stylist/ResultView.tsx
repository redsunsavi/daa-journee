"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, RefreshCw, ShoppingBag, Sparkles } from "lucide-react";
import { lookById, type Look } from "@/data/looks";
import { productById } from "@/data/products";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import MagneticButton from "@/components/ui/MagneticButton";
import RotatingSticker from "@/components/ui/RotatingSticker";
import type { Contribution } from "@/lib/stylistMatcher";

type Props = {
  look: Look;
  alternatives: Look[];
  breakdown: Contribution[];
  onReset: () => void;
  onPickAlternative: (id: string) => void;
};

export default function ResultView({
  look,
  alternatives,
  breakdown,
  onReset,
  onPickAlternative
}: Props) {
  const { add } = useCart();
  const { setCartOpen } = useUI();

  const items = look.itemIds.map((id) => productById(id)).filter(Boolean);

  const addAll = () => {
    items.forEach((p) => {
      if (!p) return;
      add({
        productId: p.id,
        size: p.sizes[Math.floor(p.sizes.length / 2)] ?? p.sizes[0],
        color: p.colors[0].name,
        qty: 1
      });
    });
    setCartOpen(true);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="pt-28 md:pt-32 pb-24"
    >
      <div className="container-x">
        <div className="caption text-fg-muted mb-6 inline-flex items-center gap-2">
          <Sparkles size={14} /> Готовый образ для вас
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] bg-bg-alt overflow-hidden rounded-[8px]"
            >
              <Image
                src={look.heroImage}
                alt={look.title}
                fill
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </motion.div>
            <RotatingSticker
              text="curated for you · ai stylist"
              size={120}
              speed="slow"
              innerLabel="✦"
              className="absolute -bottom-6 -right-6 text-fg/80 hidden md:block"
            />
          </div>

          <div className="lg:col-span-5">
            <h1 className="display text-[clamp(40px,5vw,72px)] leading-[1] tracking-[-0.02em]">
              {look.title}
            </h1>
            <p className="mt-4 text-fg-muted">{look.description}</p>

            <div className="mt-8 p-6 border border-line rounded-2xl bg-bg-alt">
              <div className="caption text-fg-muted mb-3">Почему этот образ</div>
              <p className="text-fg leading-relaxed">{look.rationale}</p>
            </div>

            <div className="mt-8">
              <div className="caption text-fg-muted mb-3">
                Совпадение по 11 алгоритмам
              </div>
              <div className="space-y-2">
                {breakdown.map((c) => {
                  const pct = c.max > 0 ? (c.score / c.max) * 100 : 0;
                  return (
                    <div key={c.algo} className="flex items-center gap-3 text-sm">
                      <span className="w-36 text-fg-muted">{c.label}</span>
                      <div className="flex-1 h-1 bg-line rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full bg-fg"
                        />
                      </div>
                      <span className="w-10 text-right text-fg-muted">
                        {Math.round(pct)}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <MagneticButton onClick={addAll} variant="solid" size="lg">
                <ShoppingBag size={14} />
                Добавить весь образ
              </MagneticButton>
              <MagneticButton onClick={onReset} variant="outline" size="lg">
                <RefreshCw size={14} />
                Пройти заново
              </MagneticButton>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <div className="caption text-fg-muted mb-6">Вещи в этом образе</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {items.map((p, i) =>
              p ? (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 32, x: i % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{
                    delay: 0.3 + i * 0.12,
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="group"
                >
                  <Link
                    href={`/product/${p.slug}`}
                    className="block relative aspect-[3/4] bg-bg-alt overflow-hidden"
                    data-cursor="view"
                  >
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                  </Link>
                  <div className="mt-3 flex items-start justify-between">
                    <div className="text-sm">{p.name}</div>
                    <div className="text-sm text-fg-muted">
                      {p.price.toLocaleString("ru-RU")} ₽
                    </div>
                  </div>
                </motion.div>
              ) : null
            )}
          </div>
        </div>

        {alternatives.length > 0 && (
          <div className="mt-24">
            <div className="caption text-fg-muted mb-6">
              Альтернативные образы — почти подошли
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {alternatives.map((alt) => (
                <button
                  key={alt.id}
                  onClick={() => onPickAlternative(alt.id)}
                  className="group relative aspect-[16/9] overflow-hidden bg-bg-alt text-left"
                  data-cursor="view"
                >
                  <Image
                    src={alt.heroImage}
                    alt={alt.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-fg/60 via-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-bg">
                    <div>
                      <div className="caption opacity-80">{alt.id}</div>
                      <div className="display text-2xl mt-1">{alt.title}</div>
                    </div>
                    <ArrowRight size={20} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}

export function ResultLoader({ id }: { id: string }) {
  const look = lookById(id);
  if (!look) return null;
  return <></>;
}
