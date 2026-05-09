"use client";
import { useEffect, useState } from "react";

export function useMediaQuery(query: string) {
  const [match, setMatch] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatch(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return match;
}

export const useIsTouch = () =>
  !useMediaQuery("(hover: hover) and (pointer: fine)");

export const useReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");
