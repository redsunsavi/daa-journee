"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useUI } from "@/store/ui";
import { useCart } from "@/store/cart";
import { productById } from "@/data/products";

export default function CartDrawer() {
  const { cartOpen, setCartOpen } = useUI();
  const { lines, setQty, remove } = useCart();

  const subtotal = lines.reduce((s, l) => {
    const p = productById(l.productId);
    return p ? s + p.price * l.qty : s;
  }, 0);

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-fg/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 bottom-0 z-[71] w-[min(480px,92vw)] bg-bg flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-label="Корзина"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-line">
              <span className="caption">Корзина · {lines.length}</span>
              <button onClick={() => setCartOpen(false)} aria-label="Закрыть корзину">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {lines.length === 0 && (
                <div className="text-center py-20">
                  <div className="display text-3xl mb-4">Корзина пуста</div>
                  <p className="text-fg-muted mb-8">
                    Подберите вещь — или начните с AI-стилиста.
                  </p>
                  <Link
                    href="/stylist/ai"
                    onClick={() => setCartOpen(false)}
                    className="caption underline underline-offset-4"
                  >
                    Пройти тест →
                  </Link>
                </div>
              )}

              {lines.map((l, i) => {
                const p = productById(l.productId);
                if (!p) return null;
                return (
                  <motion.div
                    key={`${l.productId}-${l.size}-${l.color}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex gap-4"
                  >
                    <div className="relative w-20 h-28 bg-bg-alt overflow-hidden">
                      <Image
                        src={p.images[0]}
                        alt={p.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm">{p.name}</div>
                      <div className="text-xs text-fg-muted mt-1">
                        {l.size} · {l.color}
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 border border-line rounded-full px-1">
                          <button
                            className="w-7 h-7 flex items-center justify-center"
                            onClick={() =>
                              setQty(l.productId, l.size, l.color, l.qty - 1)
                            }
                            aria-label="Уменьшить"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm w-5 text-center">{l.qty}</span>
                          <button
                            className="w-7 h-7 flex items-center justify-center"
                            onClick={() =>
                              setQty(l.productId, l.size, l.color, l.qty + 1)
                            }
                            aria-label="Увеличить"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <span className="text-sm">
                          {(p.price * l.qty).toLocaleString("ru-RU")} ₽
                        </span>
                      </div>
                    </div>
                    <button
                      className="self-start text-fg-muted hover:text-fg"
                      onClick={() => remove(l.productId, l.size, l.color)}
                      aria-label="Удалить"
                    >
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-line px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="caption">Итого</span>
                  <span className="display text-2xl">
                    {subtotal.toLocaleString("ru-RU")} ₽
                  </span>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="block text-center bg-fg text-bg py-4 rounded-full caption hover:bg-accent-2 transition-colors"
                >
                  Оформить заказ →
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
