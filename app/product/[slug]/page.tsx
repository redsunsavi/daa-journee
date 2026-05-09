"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { useUI } from "@/store/ui";
import MagneticButton from "@/components/ui/MagneticButton";
import ProductCard from "@/components/product/ProductCard";

type PageProps = { params: { slug: string } };

export default function ProductPage({ params }: PageProps) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0]);
  const [color, setColor] = useState(product.colors[0].name);
  const [imageIdx, setImageIdx] = useState(0);

  const { add } = useCart();
  const { toggle, has } = useFavorites();
  const { setCartOpen } = useUI();

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <section className="pt-32 md:pt-36 pb-24">
      <div className="container-x">
        <nav className="caption text-fg-muted mb-8 flex flex-wrap gap-2">
          <Link href="/catalog" className="hover:text-fg">Каталог</Link>
          <span>/</span>
          <Link href={`/catalog/${product.category}`} className="hover:text-fg">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-fg">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-2 hidden lg:flex flex-col gap-3 order-1">
            {product.images.map((src, i) => (
              <button
                key={i}
                onClick={() => setImageIdx(i)}
                className={`relative aspect-[3/4] bg-bg-alt overflow-hidden border-2 transition-colors ${
                  i === imageIdx ? "border-fg" : "border-transparent"
                }`}
                aria-label={`Фото ${i + 1}`}
              >
                <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>

          <motion.div
            key={imageIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 relative aspect-[3/4] bg-bg-alt overflow-hidden order-2"
          >
            <Image
              src={product.images[imageIdx]}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          <div className="lg:col-span-4 order-3">
            <div className="caption text-fg-muted mb-4">daa.journée / {product.category}</div>
            <h1 className="display text-[clamp(28px,3.5vw,56px)] leading-[1] mb-4">
              {product.name}
            </h1>
            <div className="text-2xl mb-8">
              {product.price.toLocaleString("ru-RU")} ₽
            </div>

            <div className="mb-6">
              <div className="caption text-fg-muted mb-3">Цвет — {color}</div>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    className={`w-9 h-9 rounded-full border-2 transition-all ${
                      color === c.name ? "border-fg" : "border-line"
                    }`}
                    style={{ background: c.hex }}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            <div className="mb-8">
              <div className="caption text-fg-muted mb-3">Размер</div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`min-w-12 h-11 px-4 caption border rounded-full transition-colors ${
                      size === s
                        ? "bg-fg text-bg border-fg"
                        : "border-line hover:border-fg"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <MagneticButton
                size="lg"
                onClick={() => {
                  add({ productId: product.id, size, color, qty: 1 });
                  setCartOpen(true);
                }}
                className="flex-1"
              >
                <ShoppingBag size={16} /> В корзину
              </MagneticButton>
              <MagneticButton
                size="lg"
                variant="outline"
                onClick={() => toggle(product.id)}
                ariaLabel="В избранное"
              >
                <Heart
                  size={16}
                  fill={has(product.id) ? "currentColor" : "none"}
                />
              </MagneticButton>
            </div>

            <div className="mt-12 space-y-4 text-sm text-fg/80 leading-relaxed">
              <p>{product.description}</p>
              <p className="caption text-fg-muted">Состав: {product.composition}</p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-32">
            <div className="caption text-fg-muted mb-6">Ещё в этой категории</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
