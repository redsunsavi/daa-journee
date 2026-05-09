"use client";

import { ReactNode } from "react";
import clsx from "clsx";

type Props = {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
};

export default function Marquee({
  children,
  duration = 40,
  reverse = false,
  className
}: Props) {
  return (
    <div
      className={clsx("marquee", className)}
      data-reverse={reverse}
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      aria-hidden
    >
      <div className="marquee__track">{children}</div>
      <div className="marquee__track" aria-hidden>
        {children}
      </div>
    </div>
  );
}
