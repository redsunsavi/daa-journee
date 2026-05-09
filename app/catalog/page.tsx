import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import { RevealLines } from "@/components/ui/Reveal";

export const metadata = {
  title: "Каталог — daa.journée",
  description: "Все товары daa.journée: верх, низ, дети, аксессуары."
};

export default function CatalogPage() {
  return (
    <section className="pt-40 pb-24">
      <div className="container-x">
        <div className="caption text-fg-muted mb-6">Каталог</div>
        <h1 className="h-display max-w-[14ch]">
          <span className="block">
            <RevealLines text="Все" />
          </span>
          <span className="block italic">
            <RevealLines text="товары" stagger={0.06} />
          </span>
        </h1>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Link
            href="/catalog"
            className="caption px-4 py-2 rounded-full bg-fg text-bg"
          >
            Все
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/catalog/${c.slug}`}
              className="caption px-4 py-2 rounded-full border border-line hover:border-fg transition-colors"
            >
              {c.subtitle === c.title ? c.title : `${c.title} · ${c.subtitle}`}
            </Link>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
