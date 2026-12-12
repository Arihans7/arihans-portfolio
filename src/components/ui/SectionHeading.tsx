"use client";

import { motion } from "framer-motion";
import TextReveal from "../animations/TextReveal";
import { EASE } from "@/src/lib/motion";

interface Props {
  subtitle: string;
  title: string;
}

export default function SectionHeading({ subtitle, title }: Props) {
  return (
    <div className="mb-16">
      <div className="mb-5 flex items-center gap-4">
        <motion.span
          className="h-px w-12 origin-left bg-neutral-400"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
        />
        <motion.p
          className="text-xs uppercase tracking-[0.35em] text-neutral-500"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      </div>

      <TextReveal
        as="h2"
        text={title}
        stagger={0.04}
        className="max-w-3xl text-5xl font-black leading-[1] tracking-[-0.05em] md:text-6xl"
      />
    </div>
  );
}
