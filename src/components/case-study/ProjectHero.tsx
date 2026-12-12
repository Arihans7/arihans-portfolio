"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "../animations/TextReveal";
import Magnetic from "../animations/Magnetic";
import PillLink from "../ui/PillLink";
import { EASE, EASE_IN_OUT } from "@/src/lib/motion";
import type { CaseStudy } from "@/src/data/caseStudies";

// Hero content starts as the entry curtain lifts.
const D = 1.1;

export default function ProjectHero({ study }: { study: CaseStudy }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, ease: EASE, delay: D + delay },
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-black text-white"
    >
      {/* Entry curtain with the project name */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-[#0b0b0b]"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 1, ease: EASE_IN_OUT, delay: 0.6 }}
      >
        <div className="overflow-hidden">
          <motion.span
            className="block text-sm uppercase tracking-[0.5em] text-neutral-400"
            initial={{ y: "110%" }}
            animate={{ y: ["110%", "0%", "0%", "-110%"] }}
            transition={{ duration: 1.3, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }}
          >
            {study.title}
          </motion.span>
        </div>
      </motion.div>

      {/* Background with parallax + zoom-out */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.3 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 2.6, ease: EASE, delay: 0.5 }}
        >
          <Image
            src={study.heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/40" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 md:px-10 lg:px-16"
      >
        <div className="flex items-center gap-4">
          <motion.span
            className="h-px w-12 origin-left bg-neutral-500"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: EASE, delay: D }}
          />
          <motion.p {...fadeIn(0.1)} className="text-sm uppercase tracking-[0.3em] text-neutral-400 md:tracking-[0.4em]">
            {study.eyebrow}
          </motion.p>
        </div>

        <TextReveal
          as="h1"
          text={study.title.toUpperCase()}
          by="char"
          start
          delay={D + 0.1}
          stagger={0.06}
          duration={1.2}
          className="mt-6 text-6xl font-black leading-none tracking-[-0.05em] sm:text-7xl md:text-8xl lg:text-[140px]"
        />

        <motion.p {...fadeIn(0.5)} className="mt-10 max-w-2xl text-xl leading-9 text-neutral-300">
          {study.tagline}
        </motion.p>

        <div className="mt-12 flex flex-wrap gap-3">
          {study.stack.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE, delay: D + 0.7 + i * 0.06 }}
              className="rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur transition-colors duration-300 hover:bg-white hover:text-black"
            >
              {item}
            </motion.span>
          ))}
        </div>

        <motion.div {...fadeIn(1.1)} className="mt-14 flex flex-wrap gap-4">
          {study.live && (
            <Magnetic>
              <PillLink href={study.live} external dark className="px-8 py-4 text-base">
                Live Website
              </PillLink>
            </Magnetic>
          )}
          <Magnetic>
            <PillLink href={study.github} external dark className="px-8 py-4 text-base">
              View GitHub
            </PillLink>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: D + 1.5, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-400">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-white/20">
          <span className="absolute left-0 top-0 h-1/2 w-px animate-scroll-dot bg-white" />
        </span>
      </motion.div>
    </section>
  );
}
