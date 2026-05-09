"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useFavorites } from "@/store/favorites";
import type { Product } from "@/data/products";

export default function ProductCard({
  product,
  index = 0
}: {
  product: Product;
  index?: number;
}) {
  const [hover, setHover] = useState(false);
  const fav = useFavorites();
  const isFav = fav.has(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: (index % 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[3/4] bg-bg-alt overflow-hidden"
        data-cursor="view"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className={`object-cover transition-opacity duration-500 ${
            hover ? "opacity-0" : "opacity-100"
          }`}
        />
        <Image
          src={product.images[1] ?? product.images[0]}
          alt=""
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className={`object-cover transition-transform duration-700 ease-out-expo ${
            hover ? "opacity-100 scale-105" : "opacity-0"
          }`}
        />

        {product.isNew && (
          <span className="absolute top-3 left-3 caption bg-bg/90 text-fg px-2 py-1">
            New
          </span>
        )}

        <button
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-bg/85 backdrop-blur-sm flex items-center justify-center hover:bg-bg transition-colors"
          aria-label={isFav ? "Удалить из избранного" : "В избранное"}
          onClick={(e) => {
            e.preventDefault();
            fav.toggle(product.id);
          }}
        >
          <Heart
            size={16}
            fill={isFav ? "currentColor" : "none"}
            className={isFav ? "text-error" : ""}
          />
        </button>
      </Link>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/product/${product.slug}`} className="text-base hover:text-accent-2">
            {product.name}
          </Link>
          <div className="caption text-fg-muted mt-1">
            {product.colors.length} цвета
          </div>
        </div>
        <div className="text-base shrink-0">
          {product.price.toLocaleString("ru-RU")} ₽
        </div>
      </div>
    </motion.div>
  );
}
