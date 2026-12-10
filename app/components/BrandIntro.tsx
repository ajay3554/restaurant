"use client";

import { useEffect, useState } from "react";
import {
  animate as runAnimation,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

const INTRO_KEY = "lecoq-brand-intro-seen";

export default function BrandIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const progress = useMotionValue(1);
  const counter = useTransform(progress, Math.round);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (sessionStorage.getItem(INTRO_KEY)) {
      setIsVisible(false);
      return;
    }

    const animation = runAnimation(progress, 100, {
      duration: reduceMotion ? 0.25 : 1.8,
      ease: "easeInOut",
      onComplete: () => {
        sessionStorage.setItem(INTRO_KEY, "true");
        setIsVisible(false);
      },
    });

    return () => animation.stop();
  }, [progress, reduceMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-label="LE COQ O’RIZ&CO loading"
          aria-live="polite"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#321015] text-[#fff1d2]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.025 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.65, ease: "easeInOut" }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(166,49,39,0.28),transparent_58%)]" />
          <motion.div
            className="relative flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.75, ease: "easeOut" }}
          >
            <span className="text-[clamp(2rem,7vw,4.5rem)] font-black tracking-[-0.06em] text-[#ffe0a2]">
              LE COQ
            </span>
            <span className="mt-1 text-[clamp(0.9rem,2.4vw,1.4rem)] font-bold tracking-[0.42em]">
              O’RIZ&CO
            </span>
            <span className="mt-4 text-[9px] font-semibold tracking-[0.5em] text-[#e7c7a2]/75 sm:text-[11px]">
              GRILL · RICE · FLAVOUR
            </span>
            <div className="mt-9 h-px w-32 bg-gradient-to-r from-transparent via-[#d6a64b] to-transparent" />
            <motion.span className="mt-4 text-xs tabular-nums text-[#f4d18c]">
              {counter}
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
