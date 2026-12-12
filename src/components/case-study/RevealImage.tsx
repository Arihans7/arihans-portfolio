"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

/** Image that expands from an inset clip and drifts with scroll. */
export default function RevealImage({
  src,
  alt,
  className = "h-[600px]",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden rounded-[32px] shadow-2xl ${className}`}
      initial={{ clipPath: "inset(12% 10% 12% 10% round 48px)" }}
      animate={inView ? { clipPath: "inset(0% 0% 0% 0% round 32px)" } : undefined}
      transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div className="absolute inset-[-10%]" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-cover object-left-top"
        />
      </motion.div>
    </motion.div>
  );
}
