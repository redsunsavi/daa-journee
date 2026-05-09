"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  productId: string;
  size: string;
  color: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  add: (line: CartLine) => void;
  remove: (productId: string, size: string, color: string) => void;
  setQty: (productId: string, size: string, color: string, qty: number) => void;
  clear: () => void;
  totalCount: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (line) =>
        set((s) => {
          const idx = s.lines.findIndex(
            (l) =>
              l.productId === line.productId &&
              l.size === line.size &&
              l.color === line.color
          );
          if (idx >= 0) {
            const lines = [...s.lines];
            lines[idx] = { ...lines[idx], qty: lines[idx].qty + line.qty };
            return { lines };
          }
          return { lines: [...s.lines, line] };
        }),
      remove: (productId, size, color) =>
        set((s) => ({
          lines: s.lines.filter(
            (l) =>
              !(l.productId === productId && l.size === size && l.color === color)
          )
        })),
      setQty: (productId, size, color, qty) =>
        set((s) => ({
          lines: s.lines.map((l) =>
            l.productId === productId && l.size === size && l.color === color
              ? { ...l, qty: Math.max(1, qty) }
              : l
          )
        })),
      clear: () => set({ lines: [] }),
      totalCount: () => get().lines.reduce((s, l) => s + l.qty, 0)
    }),
    { name: "shop1-cart" }
  )
);
