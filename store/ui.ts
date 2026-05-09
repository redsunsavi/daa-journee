"use client";
import { create } from "zustand";

type UIState = {
  cartOpen: boolean;
  menuOpen: boolean;
  setCartOpen: (v: boolean) => void;
  setMenuOpen: (v: boolean) => void;
};

export const useUI = create<UIState>((set) => ({
  cartOpen: false,
  menuOpen: false,
  setCartOpen: (v) => set({ cartOpen: v, menuOpen: v ? false : false }),
  setMenuOpen: (v) => set({ menuOpen: v, cartOpen: v ? false : false })
}));
