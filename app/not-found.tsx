import Link from "next/link";
import RotatingSticker from "@/components/ui/RotatingSticker";

export default function NotFound() {
  return (
    <section className="min-h-svh flex items-center justify-center pt-40 pb-24">
      <div className="container-x text-center">
        <div className="display text-[clamp(96px,18vw,260px)] leading-none">
          404
        </div>
        <p className="mt-4 max-w-md mx-auto text-fg-muted">
          Страница не найдена. Возможно, ссылка устарела.
        </p>
        <div className="mt-10 flex flex-col items-center gap-6">
          <Link
            href="/"
            className="caption underline underline-offset-[6px] hover:text-fg"
          >
            На главную →
          </Link>
          <RotatingSticker text="lost · lost" size={120} innerLabel="✿" />
        </div>
      </div>
    </section>
  );
}
