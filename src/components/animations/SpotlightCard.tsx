"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef } from "react";
import { cn } from "@/src/lib/utils";

/** Card with a cursor-following spotlight and a subtle 3D tilt. */
export default function SpotlightCard({
  children,
  className,
  dark = false,
  tilt = 5,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  tilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const spring = { stiffness: 200, damping: 20 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  const glow = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.07)";
  const background = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, ${glow}, transparent 70%)`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        mx.set(x);
        my.set(y);
        rotateY.set((x / r.width - 0.5) * tilt);
        rotateX.set(-(y / r.height - 0.5) * tilt);
      }}
      onMouseLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={cn("group relative overflow-hidden", className)}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background }}
      />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
