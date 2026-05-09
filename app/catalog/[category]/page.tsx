import { notFound } from "next/navigation";
import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { productsByCategory } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import { RevealLines } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export default function CategoryPage({
  params
}: {
  params: { category: string };
}) {
  const cat = CATEGORIES.find((c) => c.slug === params.category);
  if (!cat) notFound();
  const products = productsByCategory(params.category);

  return (
    <section className="pt-40 pb-24">
      <div className="container-x">
        <div className="caption text-fg-muted mb-6">
          <Link href="/catalog" className="hover:text-fg">
            Каталог
          </Link>{" "}
          / {cat.subtitle}
        </div>
        <h1 className="h-display max-w-[14ch]">
          <span className="block">
            <RevealLines text={cat.title} />
          </span>
          <span className="block italic text-[0.45em] text-fg-muted">
            <RevealLines text={cat.subtitle} stagger={0.06} />
          </span>
        </h1>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Link
            href="/catalog"
            className="caption px-4 py-2 rounded-full border border-line hover:border-fg"
          >
            Все
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/catalog/${c.slug}`}
              className={`caption px-4 py-2 rounded-full ${
                c.slug === cat.slug
                  ? "bg-fg text-bg"
                  : "border border-line hover:border-fg"
              }`}
            >
              {c.subtitle === c.title ? c.title : `${c.title} · ${c.subtitle}`}
            </Link>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
