"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EASE } from "@/src/lib/motion";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface Props {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  /** Controlled start. When omitted, plays when scrolled into view. */
  start?: boolean;
  by?: "word" | "char";
}

/**
 * Masked line/word/char reveal. Use "\n" in `text` for line breaks.
 */
export default function TextReveal({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  stagger,
  duration = 0.9,
  start,
  by = "word",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const play = start ?? inView;
  const step = stagger ?? (by === "char" ? 0.035 : 0.06);

  const lines = text.split("\n").map((line) => line.split(" "));
  let counter = 0;
  const indexed = lines.map((words) =>
    words.map((word) => {
      const units = by === "char" ? Array.from(word) : [word];
      return units.map((unit) => ({ unit, i: counter++ }));
    })
  );

  return (
    <Tag className={className}>
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span ref={ref} aria-hidden className="block">
        {indexed.map((words, li) => (
          <span key={li} className="block">
            {words.map((units, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap">
                {units.map(({ unit, i }) => (
                  <span
                    key={i}
                    className="-mx-[0.05em] -mb-[0.12em] inline-block overflow-hidden px-[0.05em] pb-[0.12em] align-bottom"
                  >
                    <motion.span
                      className="inline-block will-change-transform"
                      initial={{ y: "115%", rotate: 4 }}
                      animate={play ? { y: "0%", rotate: 0 } : undefined}
                      transition={{ duration, ease: EASE, delay: delay + i * step }}
                    >
                      {unit}
                    </motion.span>
                  </span>
                ))}
                {wi < words.length - 1 && <span>&nbsp;</span>}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
}
