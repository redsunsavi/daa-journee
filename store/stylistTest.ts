"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Answers } from "@/lib/stylistMatcher";

export type Phase = "intro" | "questions" | "thinking" | "result";

type State = {
  phase: Phase;
  step: number; // 0..6 для семи вопросов
  answers: Partial<Answers>;
  resultId: string | null;
  alternatives: string[];
  recentShown: string[]; // используется diversity-алгоритмом
  setPhase: (p: Phase) => void;
  setStep: (n: number) => void;
  setAnswer: <K extends keyof Answers>(key: K, value: Answers[K]) => void;
  setResult: (id: string, alternatives: string[]) => void;
  reset: () => void;
};

export const useStylistTest = create<State>()(
  persist(
    (set, get) => ({
      phase: "intro",
      step: 0,
      answers: {},
      resultId: null,
      alternatives: [],
      recentShown: [],
      setPhase: (phase) => set({ phase }),
      setStep: (step) => set({ step }),
      setAnswer: (key, value) =>
        set((s) => ({ answers: { ...s.answers, [key]: value } })),
      setResult: (id, alternatives) =>
        set((s) => ({
          resultId: id,
          alternatives,
          recentShown: [id, ...s.recentShown.filter((x) => x !== id)].slice(0, 4)
        })),
      reset: () =>
        set({
          phase: "intro",
          step: 0,
          answers: {},
          resultId: null,
          alternatives: []
        })
    }),
    {
      name: "shop1-stylist",
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? (undefined as never) : window.sessionStorage
      ),
      partialize: (s) => ({
        phase: s.phase,
        step: s.step,
        answers: s.answers,
        resultId: s.resultId,
        alternatives: s.alternatives,
        recentShown: s.recentShown
      })
    }
  )
);
