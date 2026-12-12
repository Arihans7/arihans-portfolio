"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE, EASE_IN_OUT } from "@/src/lib/motion";
import { markIntroPlayed, useIntro } from "./IntroProvider";

const NAME = "ARIHANS KHOT";

export default function Preloader() {
  const { done, setDone } = useIntro();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(!done);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!show) return;

    const seen = sessionStorage.getItem("ak-intro") === "1";
    const duration = reduce ? 0.01 : seen ? 0.8 : 2.2;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    window.__lenis?.stop();
    window.scrollTo(0, 0);

    const controls = animate(0, 100, {
      duration,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        sessionStorage.setItem("ak-intro", "1");
        markIntroPlayed();
        root.style.overflow = "";
        window.__lenis?.start();
        setShow(false);
        setDone(true);
      },
    });

    return () => {
      controls.stop();
      root.style.overflow = "";
      window.__lenis?.start();
    };
  }, [show, reduce, setDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[9998] flex flex-col justify-between bg-[#0b0b0b] p-6 text-white md:p-10"
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1, ease: EASE_IN_OUT }}
        >
          <div className="flex justify-between text-xs uppercase tracking-[0.35em] text-neutral-500">
            <span>Portfolio</span>
            <span>©2026</span>
          </div>

          <div className="flex justify-center overflow-hidden">
            <h2 className="flex text-4xl font-black tracking-[-0.06em] md:text-7xl">
              {Array.from(NAME).map((ch, i) => (
                <span key={i} className="inline-block overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-110%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.04 }}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="mb-4 h-px flex-1 bg-white/10">
              <div
                className="h-px origin-left bg-white"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
            <span className="text-7xl font-black leading-none tracking-[-0.06em] tabular-nums md:text-[140px]">
              {count}
              <span className="text-neutral-600">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
