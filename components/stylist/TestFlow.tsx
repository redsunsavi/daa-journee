"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStylistTest } from "@/store/stylistTest";
import { matchLook, type Answers, type Contribution } from "@/lib/stylistMatcher";
import { lookById } from "@/data/looks";
import { QUESTIONS } from "./questions";
import Intro from "./Intro";
import QuestionStep from "./QuestionStep";
import Thinking from "./Thinking";
import ResultView from "./ResultView";
import ProgressBar from "./ProgressBar";

function castAnswer(key: keyof Answers, raw: string): unknown {
  if (key === "budget") return raw === "Infinity" ? Number.POSITIVE_INFINITY : Number(raw);
  return raw;
}

export default function TestFlow() {
  const s = useStylistTest();
  const [hydrated, setHydrated] = useState(false);
  const [breakdown, setBreakdown] = useState<Contribution[]>([]);

  // Persist hydration — избегаем mismatch.
  useEffect(() => setHydrated(true), []);

  const total = QUESTIONS.length;
  const q = QUESTIONS[s.step];

  const handleSelect = (val: string) => {
    if (!q) return;
    if (q.type === "single") {
      const v = castAnswer(q.key, val);
      s.setAnswer(q.key, v as Answers[typeof q.key]);
    } else {
      const current = (s.answers[q.key] as string[] | undefined) ?? [];
      const next = current.includes(val)
        ? current.filter((x) => x !== val)
        : [...current, val];
      s.setAnswer(q.key, next as Answers[typeof q.key]);
    }
  };

  const compute = () => {
    const a = s.answers as Answers;
    const result = matchLook(a, s.recentShown);
    s.setResult(result.best.id, result.alternatives.map((l) => l.id));
    setBreakdown(result.topBreakdown);
    s.setPhase("result");
    if (typeof window !== "undefined") {
      if (window.lenis) window.lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    }
  };

  const handleNext = () => {
    if (!q) return;
    if (s.step < total - 1) {
      s.setStep(s.step + 1);
    } else {
      s.setPhase("thinking");
    }
  };

  const handlePrev = () => {
    if (s.step > 0) s.setStep(s.step - 1);
  };

  const result = useMemo(
    () => (s.resultId ? lookById(s.resultId) ?? null : null),
    [s.resultId]
  );
  const alts = useMemo(
    () => s.alternatives.map((id) => lookById(id)).filter(Boolean) as ReturnType<typeof lookById>[],
    [s.alternatives]
  );

  if (!hydrated) {
    return <div className="min-h-[100svh]" />;
  }

  return (
    <>
      {s.phase === "questions" && <ProgressBar step={s.step} total={total} />}

      <AnimatePresence mode="wait">
        {s.phase === "intro" && (
          <motion.div key="intro">
            <Intro
              onStart={() => {
                s.setStep(0);
                s.setPhase("questions");
              }}
            />
          </motion.div>
        )}

        {s.phase === "questions" && q && (
          <motion.div key={`q-${s.step}`}>
            <QuestionStep
              q={q}
              index={s.step}
              total={total}
              value={s.answers[q.key] as string | string[] | number | undefined}
              onSelect={handleSelect}
              onNext={handleNext}
              onPrev={handlePrev}
              canGoBack={s.step > 0}
              isLast={s.step === total - 1}
            />
          </motion.div>
        )}

        {s.phase === "thinking" && (
          <motion.div key="thinking">
            <Thinking onDone={compute} />
          </motion.div>
        )}

        {s.phase === "result" && result && (
          <motion.div key="result">
            <ResultView
              look={result}
              alternatives={alts.filter((l): l is NonNullable<typeof l> => !!l)}
              breakdown={breakdown}
              onReset={() => s.reset()}
              onPickAlternative={(id) => {
                const altLook = lookById(id);
                if (!altLook) return;
                // Поднимаем альтернативу в основной результат, бэкэнд скоринга сохраняем.
                s.setResult(
                  id,
                  s.alternatives.filter((x) => x !== id).concat(s.resultId ? [s.resultId] : [])
                );
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
