"use client";

import Link from "next/link";
import { useFavorites } from "@/store/favorites";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import { RevealLines } from "@/components/ui/Reveal";

export default function FavoritesPage() {
  const ids = useFavorites((s) => s.ids);
  const items = PRODUCTS.filter((p) => ids.includes(p.id));

  return (
    <section className="pt-40 pb-24 min-h-svh">
      <div className="container-x">
        <div className="caption text-fg-muted mb-6">Избранное</div>
        <h1 className="h-display max-w-[14ch]">
          <span className="block">
            <RevealLines text="Сохранённые" />
          </span>
          <span className="block italic">
            <RevealLines text="вещи" stagger={0.06} />
          </span>
        </h1>

        {items.length === 0 ? (
          <div className="mt-16 max-w-md text-fg-muted">
            <p className="text-lg leading-relaxed mb-6">
              Здесь будут вещи, которые вы добавите в избранное в каталоге.
            </p>
            <Link
              href="/catalog"
              className="caption underline underline-offset-[6px] hover:text-fg"
            >
              Перейти в каталог →
            </Link>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
