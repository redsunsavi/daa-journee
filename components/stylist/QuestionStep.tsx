"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Question } from "./questions";

type Props = {
  q: Question;
  index: number;
  total: number;
  value: string | string[] | number | undefined;
  onSelect: (v: string) => void;
  onNext: () => void;
  onPrev: () => void;
  canGoBack: boolean;
  isLast: boolean;
};

const toStr = (v: unknown) => {
  if (v === undefined || v === null) return "";
  if (typeof v === "number") {
    if (!Number.isFinite(v)) return "Infinity";
    return String(v);
  }
  return String(v);
};

export default function QuestionStep({
  q,
  index,
  total,
  value,
  onSelect,
  onNext,
  onPrev,
  canGoBack,
  isLast
}: Props) {
  const isMulti = q.type === "multi";
  const selectedSet = new Set(
    Array.isArray(value)
      ? value.map(toStr)
      : value !== undefined
      ? [toStr(value)]
      : []
  );
  const min = isMulti && "min" in q ? q.min ?? 1 : 1;
  const canGoNext = isMulti
    ? selectedSet.size >= min
    : selectedSet.size >= 1 && Array.from(selectedSet)[0] !== "";

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={q.key as string}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -24 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-[100svh] flex flex-col pt-28 md:pt-32 pb-12"
      >
        <div className="container-x flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-12">
            <span className="caption text-fg-muted">{q.caption}</span>
            <span className="caption text-fg-muted">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <h2 className="display text-[clamp(36px,6vw,84px)] tracking-[-0.02em] leading-[1] max-w-[20ch] mb-12">
            {q.title}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl">
            {q.options.map((o, i) => {
              const selected = selectedSet.has(o.value);
              return (
                <motion.button
                  key={o.value}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.1 + i * 0.04,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  onClick={() => onSelect(o.value)}
                  className={`group relative text-left p-5 md:p-6 border rounded-2xl transition-all duration-300 ${
                    selected
                      ? "border-fg bg-fg text-bg"
                      : "border-line hover:border-fg/60"
                  }`}
                  data-cursor="link"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-lg md:text-xl font-medium leading-tight">
                        {o.label}
                      </div>
                      {o.hint && (
                        <div
                          className={`mt-2 text-sm leading-snug ${
                            selected ? "text-bg/70" : "text-fg-muted"
                          }`}
                        >
                          {o.hint}
                        </div>
                      )}
                    </div>
                    <div
                      className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                        selected ? "border-bg bg-bg text-fg" : "border-line"
                      }`}
                    >
                      {selected && <Check size={12} strokeWidth={3} />}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-auto pt-12 flex items-center justify-between">
            <button
              onClick={onPrev}
              disabled={!canGoBack}
              className="caption inline-flex items-center gap-2 disabled:opacity-30 disabled:pointer-events-none hover:text-accent-2"
            >
              <ArrowLeft size={14} /> назад
            </button>
            <button
              onClick={onNext}
              disabled={!canGoNext}
              className="caption inline-flex items-center gap-2 px-6 py-3 rounded-full bg-fg text-bg disabled:opacity-30 disabled:pointer-events-none hover:bg-accent-2 transition-colors"
              data-cursor="link"
            >
              {isLast ? "подобрать образ" : "далее"}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
