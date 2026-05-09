"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND } from "@/data/brand";

const SESSION_KEY = "daa-preload-shown";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const already =
      typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY) === "1";
    if (already) return;
    setVisible(true);

    let v = 0;
    const id = setInterval(() => {
      v += Math.random() * 14 + 6;
      if (v >= 100) {
        v = 100;
        clearInterval(id);
        setTimeout(() => {
          sessionStorage.setItem(SESSION_KEY, "1");
          setVisible(false);
        }, 250);
      }
      setProgress(Math.min(100, v));
    }, 70);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-fg text-bg"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="flex flex-col items-center gap-10 px-6">
            <div className="display-sans text-[clamp(56px,12vw,140px)] tracking-[-0.04em] lowercase font-medium leading-none">
              {BRAND.name}
            </div>
            <div className="w-[min(360px,72vw)]">
              <div className="h-px w-full bg-bg/20 overflow-hidden">
                <motion.div
                  className="h-full bg-bg"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.18 }}
                />
              </div>
              <div className="mt-3 flex justify-between caption text-bg/60">
                <span>загружается</span>
                <span>{Math.round(progress)}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
