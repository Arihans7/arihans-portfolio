"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Magnetic from "../animations/Magnetic";
import { EASE } from "@/src/lib/motion";

export default function CaseStudyNav({ title }: { title: string }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    setHidden(latest > prev && latest > 400);
  });

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 px-4 md:px-8"
      initial={{ y: -120 }}
      animate={{ y: hidden ? -120 : 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: scrolled ? 0 : 1.6 }}
    >
      <div
        className={`mx-auto mt-5 flex h-16 max-w-7xl items-center justify-between rounded-full px-3 transition-all duration-500 ${
          scrolled
            ? "border border-white/10 bg-black/60 shadow-2xl backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        <Magnetic strength={0.3}>
          <Link
            href="/#projects"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black"
          >
            <ArrowLeft size={16} className="transition-transform duration-500 group-hover:-translate-x-1" />
            Back
          </Link>
        </Magnetic>

        <span className="hidden text-xs uppercase tracking-[0.4em] text-neutral-300 sm:block">
          {title} · Case Study
        </span>

        <Link href="/" className="pr-3 text-3xl font-black tracking-[-0.08em] text-white">
          AK.
        </Link>
      </div>
    </motion.header>
  );
}
