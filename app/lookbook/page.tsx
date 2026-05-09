import Image from "next/image";
import { LOOKBOOK } from "@/data/lookbook";
import { RevealLines } from "@/components/ui/Reveal";

export const metadata = {
  title: "Лукбук — daa.journée",
  description: "Готовые образы из коллекции daa.journée."
};

export default function LookbookPage() {
  return (
    <section className="pt-40 pb-24">
      <div className="container-x">
        <div className="caption text-fg-muted mb-6">Лукбук</div>
        <h1 className="h-display max-w-[16ch]">
          <span className="block">
            <RevealLines text="Готовые" />
          </span>
          <span className="block italic">
            <RevealLines text="образы" stagger={0.06} />
          </span>
        </h1>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {LOOKBOOK.map((it) => {
            const span =
              it.span === "tall"
                ? "row-span-2 aspect-[3/4]"
                : it.span === "wide"
                ? "md:col-span-2 aspect-[16/10]"
                : "aspect-[1/1]";
            return (
              <div
                key={it.id}
                className={`relative overflow-hidden bg-bg-alt ${span}`}
              >
                <Image
                  src={it.src}
                  alt={it.title}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-1000 ease-out-expo"
                  data-cursor="view"
                />
                <div className="absolute bottom-3 left-3 caption text-bg mix-blend-difference">
                  {it.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
