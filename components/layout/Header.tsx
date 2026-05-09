"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingBag, Heart, Search, Menu, X } from "lucide-react";
import clsx from "clsx";
import { useUI } from "@/store/ui";
import { useCart } from "@/store/cart";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "@/data/brand";

const NAV = [
  { label: "Каталог", href: "/catalog" },
  { label: "Лукбук", href: "/lookbook" },
  { label: "AI-стилист", href: "/stylist/ai" },
  { label: "Видео", href: "/stylist/videos" },
  { label: "О бренде", href: "/about" }
];

export default function Header() {
  const { setCartOpen, menuOpen, setMenuOpen } = useUI();
  const count = useCart((s) => s.lines.reduce((a, l) => a + l.qty, 0));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo",
          scrolled
            ? "bg-bg/90 backdrop-blur-md border-b border-line"
            : "bg-bg/55 backdrop-blur-[6px]"
        )}
      >
        <div className="container-x flex items-center justify-between py-4 md:py-5">
          <button
            className="lg:hidden inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em]"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
            data-cursor="link"
          >
            <Menu size={20} />
            Меню
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV.slice(0, 3).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-[13px] uppercase tracking-[0.18em] hover:text-accent transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="display-sans text-[clamp(20px,2.4vw,28px)] font-medium tracking-[-0.04em] lowercase"
            aria-label={`${BRAND.name} — на главную`}
          >
            {BRAND.name}
          </Link>

          <div className="flex items-center gap-4 lg:gap-6">
            <nav className="hidden lg:flex items-center gap-8 mr-4">
              {NAV.slice(3).map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="text-[13px] uppercase tracking-[0.18em] hover:text-accent transition-colors"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <button aria-label="Поиск" className="hidden md:inline-flex">
              <Search size={18} />
            </button>
            <Link href="/favorites" aria-label="Избранное" className="hidden md:inline-flex">
              <Heart size={18} />
            </Link>
            <button
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2"
              aria-label="Корзина"
              data-cursor="link"
            >
              <ShoppingBag size={18} />
              <span className="hidden md:inline text-[12px] uppercase tracking-[0.16em]">
                Корзина {count > 0 ? `(${count})` : ""}
              </span>
              {count > 0 && (
                <span className="md:hidden absolute -top-2 -right-2 h-4 min-w-4 px-1 rounded-full bg-fg text-bg text-[10px] flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-bg flex flex-col"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="container-x flex items-center justify-between py-5">
              <span className="caption text-fg-muted">Меню</span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Закрыть меню"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em]"
              >
                <X size={20} />
                Закрыть
              </button>
            </div>
            <nav className="container-x flex-1 flex flex-col justify-center gap-3 pb-16">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.15 + i * 0.06,
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                >
                  <Link
                    href={n.href}
                    onClick={() => setMenuOpen(false)}
                    className="display-sans block text-[clamp(40px,9vw,96px)] leading-[1] hover:text-accent transition-colors lowercase"
                  >
                    {n.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
