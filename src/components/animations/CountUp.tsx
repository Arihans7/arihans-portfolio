"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE } from "@/src/lib/motion";

export default function CountUp({
  to,
  from = 0,
  pad = 0,
  prefix = "",
  suffix = "",
  duration = 2,
}: {
  to: number;
  from?: number;
  pad?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(from, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, from, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value >= 1000 ? value.toLocaleString("en-US") : String(value).padStart(pad, "0")}
      {suffix}
    </span>
  );
}
