"use client";

import { useEffect, useRef, useState } from "react";
import { useIsTouch } from "@/hooks/useMediaQuery";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [hovering, setHovering] = useState<"none" | "link" | "view" | "drag">(
    "none"
  );
  const isTouch = useIsTouch();

  useEffect(() => {
    if (isTouch) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const tick = () => {
      rx = lerp(rx, mx, 0.16);
      ry = lerp(ry, my, 0.16);
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const interactive = t.closest("a, button, [data-cursor]");
      if (!interactive) {
        setHovering("none");
        return;
      }
      const cur = interactive.getAttribute("data-cursor");
      if (cur === "view") setHovering("view");
      else if (cur === "drag") setHovering("drag");
      else setHovering("link");
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [isTouch]);

  if (isTouch) return null;

  const ringSize =
    hovering === "view" || hovering === "drag" ? 88 : hovering === "link" ? 56 : 36;

  const label =
    hovering === "view" ? "Смотреть" : hovering === "drag" ? "← →" : "";

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-fg mix-blend-difference"
        style={{ filter: "invert(1)" }}
        aria-hidden
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border border-fg/40 backdrop-blur-[1px] transition-[width,height,background-color,color] duration-300 ease-out-expo"
        style={{
          width: ringSize,
          height: ringSize,
          mixBlendMode:
            hovering === "view" || hovering === "drag" ? "difference" : "normal",
          backgroundColor:
            hovering === "view" || hovering === "drag"
              ? "rgba(255,255,255,0.95)"
              : "transparent",
          color: hovering === "view" || hovering === "drag" ? "#000" : "var(--fg)"
        }}
      >
        <span
          ref={labelRef}
          className="text-[10px] uppercase tracking-[0.18em] font-medium"
        >
          {label}
        </span>
      </div>
    </>
  );
}
