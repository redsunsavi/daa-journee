import Link from "next/link";
import Marquee from "@/components/ui/Marquee";
import { BRAND } from "@/data/brand";

const COLS = [
  {
    title: "Магазин",
    links: [
      { label: "Все товары", href: "/catalog" },
      { label: "Низ — для тебя сегодняшней", href: "/catalog/women-bottom" },
      { label: "Верх — для тебя сегодняшней", href: "/catalog/women-top" },
      { label: "Для тебя маленькой", href: "/catalog/kids-top" },
      { label: "Аксессуары", href: "/catalog/accessories" }
    ]
  },
  {
    title: "Помощь",
    links: [
      { label: "Доставка", href: "/delivery" },
      { label: "Оплата", href: "/payment" },
      { label: "Возврат", href: "/refund" },
      { label: "Контакты", href: "/contacts" }
    ]
  },
  {
    title: "Студия",
    links: [
      { label: "О бренде", href: "/about" },
      { label: "Лукбук", href: "/lookbook" },
      { label: "База от стилиста", href: "/stylist/base" },
      { label: "AI-стилист", href: "/stylist/ai" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="relative bg-fg text-bg overflow-hidden">
      <div className="border-y border-bg/10 py-6">
        <Marquee duration={48}>
          <span className="display-sans text-[clamp(48px,8vw,140px)] leading-none lowercase">
            {BRAND.name}
            <span className="mx-6 text-accent">{BRAND.starOrnament}</span>
            нас носят
            <span className="mx-6 text-accent">{BRAND.starOrnament}</span>
            нас любят
            <span className="mx-6 text-accent">{BRAND.starOrnament}</span>
            мы свои
            <span className="mx-6 text-accent">{BRAND.starOrnament}</span>
          </span>
        </Marquee>
      </div>

      <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-10 py-16">
        <div className="col-span-2">
          <div className="display-sans text-[clamp(40px,5vw,80px)] leading-none mb-6 lowercase">
            {BRAND.name}
          </div>
          <p className="max-w-md text-bg/75 leading-relaxed">
            <span className="accent-italic text-bg/95">{BRAND.duality}</span>
            <br />
            Бренд для женщин, которые умеют мечтать. Базовый, но неожиданный
            гардероб без пафоса и надменности.
          </p>
          <form className="mt-8 max-w-md flex items-center gap-2 border-b border-bg/30 pb-3">
            <input
              type="email"
              placeholder="Email — подписка на дроп"
              className="flex-1 bg-transparent outline-none placeholder:text-bg/50 text-bg"
            />
            <button
              type="submit"
              className="caption text-bg/80 hover:text-bg transition-colors"
              aria-label="Подписаться"
            >
              →
            </button>
          </form>
        </div>

        {COLS.map((c) => (
          <div key={c.title}>
            <div className="caption text-bg/50 mb-5">{c.title}</div>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-bg/85 hover:text-bg transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-x flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-6 border-t border-bg/10 text-bg/60 text-sm">
        <div>© {new Date().getFullYear()} {BRAND.name}. Все права защищены.</div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {BRAND.socials.map((s) => (
            <a
              key={s}
              href="#"
              className="caption hover:text-bg transition-colors"
              data-cursor="link"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
