"use client";

import Link from "next/link";
import { ReactNode, forwardRef, MouseEvent } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import clsx from "clsx";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  variant?: "solid" | "outline" | "ghost";
  size?: "md" | "lg";
  className?: string;
  ariaLabel?: string;
};

const base =
  "relative inline-flex items-center justify-center rounded-full font-medium uppercase tracking-[0.16em] text-[12px] transition-colors duration-300 ease-out-expo whitespace-nowrap";
const sizes = {
  md: "h-12 px-7",
  lg: "h-16 px-10 text-[13px]"
};
const variants = {
  solid: "bg-fg text-bg hover:bg-accent-2",
  outline: "border border-fg/40 text-fg hover:border-fg",
  ghost: "text-fg hover:text-accent-2"
};

const MagneticButton = forwardRef<HTMLElement, Props>(function MagneticButton(
  { children, href, onClick, variant = "solid", size = "md", className, ariaLabel },
  _ref
) {
  const wrapRef = useMagnetic<HTMLDivElement>({ strength: 0.4, radius: 90 });

  const inner = (
    <span className="relative inline-flex items-center gap-2 will-change-transform">
      {children}
    </span>
  );

  const cls = clsx(base, sizes[size], variants[variant], className);

  if (href) {
    return (
      <div ref={wrapRef} className="inline-block will-change-transform">
        <Link href={href} className={cls} aria-label={ariaLabel}>
          {inner}
        </Link>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="inline-block will-change-transform">
      <button onClick={onClick} className={cls} aria-label={ariaLabel}>
        {inner}
      </button>
    </div>
  );
});

export default MagneticButton;
