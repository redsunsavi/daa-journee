"use client";

import clsx from "clsx";

type Props = {
  text: string;
  size?: number;
  className?: string;
  speed?: "slow" | "slower" | "reverse";
  innerLabel?: string;
};

// Декоративный «крутящийся» круг с текстом по окружности.
// Дизайн-код daa.journée — внутри ставится красный ✢ (orange ornament).
export default function RotatingSticker({
  text,
  size = 160,
  className,
  speed = "slow",
  innerLabel = "✢"
}: Props) {
  const id = `path-${text.replace(/[^a-z0-9]/gi, "-")}-${size}`;
  const radius = size / 2 - 14;

  const speedClass =
    speed === "slow"
      ? "spin-slow"
      : speed === "slower"
      ? "spin-slower"
      : "spin-reverse";

  return (
    <div
      className={clsx(
        "relative pointer-events-none isolate select-none",
        className
      )}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg
        className={clsx("absolute inset-0", speedClass)}
        viewBox={`0 0 ${size} ${size}`}
        style={{ overflow: "visible" }}
      >
        <defs>
          <path
            id={id}
            d={`M ${size / 2}, ${size / 2} m -${radius}, 0 a ${radius},${radius} 0 1,1 ${
              radius * 2
            },0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        <text
          fill="currentColor"
          style={{
            fontSize: 11,
            letterSpacing: "0.22em",
            textTransform: "lowercase",
            fontWeight: 500
          }}
        >
          <textPath href={`#${id}`}>{`${text} · ${text} · ${text} · `}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[20px] text-accent">
        {innerLabel}
      </div>
    </div>
  );
}
