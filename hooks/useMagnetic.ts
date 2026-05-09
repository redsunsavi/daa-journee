"use client";
import { useEffect, useRef } from "react";
import { useIsTouch, useReducedMotion } from "./useMediaQuery";

type Opts = {
  strength?: number; // 0..1
  radius?: number; // px
};

export function useMagnetic<T extends HTMLElement>({
  strength = 0.35,
  radius = 80
}: Opts = {}) {
  const ref = useRef<T | null>(null);
  const isTouch = useIsTouch();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (isTouch || reduced) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const tick = () => {
      cx = lerp(cx, tx, 0.18);
      cy = lerp(cy, ty, 0.18);
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(
        2
      )}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const ex = e.clientX - (rect.left + rect.width / 2);
      const ey = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(ex, ey);
      if (dist < radius + Math.max(rect.width, rect.height) / 2) {
        tx = ex * strength;
        ty = ey * strength;
      } else {
        tx = 0;
        ty = 0;
      }
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };

    window.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.style.transform = "";
    };
  }, [strength, radius, isTouch, reduced]);

  return ref;
}
