import Link from "next/link";
import RotatingSticker from "@/components/ui/RotatingSticker";
import { RevealLines } from "@/components/ui/Reveal";

type Props = {
  caption: string;
  title: string;
  italic?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export default function StubPage({
  caption,
  title,
  italic,
  description = "Раздел в работе. Здесь появится полноценный контент бренда — текст и фотографии.",
  ctaHref = "/",
  ctaLabel = "На главную"
}: Props) {
  return (
    <section className="relative pt-40 pb-32 min-h-svh">
      <div className="container-x">
        <div className="caption text-fg-muted mb-6">{caption}</div>
        <h1 className="h-display max-w-[16ch]">
          <span className="block">
            <RevealLines text={title} />
          </span>
          {italic && (
            <span className="block italic">
              <RevealLines text={italic} stagger={0.06} />
            </span>
          )}
        </h1>

        <div className="mt-12 grid md:grid-cols-12 gap-10 items-start">
          <p className="md:col-span-6 max-w-xl text-lg text-fg/85 leading-relaxed">
            {description}
          </p>
          <div className="md:col-span-5 md:col-start-8 flex items-center gap-6">
            <Link
              href={ctaHref}
              className="caption underline underline-offset-[6px] decoration-line hover:decoration-fg"
            >
              {ctaLabel} →
            </Link>
            <RotatingSticker
              text="скоро · soon"
              size={120}
              speed="slow"
              innerLabel="✿"
              className="text-fg/70"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
