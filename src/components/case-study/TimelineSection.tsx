"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionTitle from "./SectionTitle";
import FadeUp from "../animations/FadeUp";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function TimelineSection({ data }: { data: CaseStudy["timeline"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="Development Journey" title={data.title} description={data.description} />

        <div ref={ref} className="relative mt-24">
          <div className="absolute left-6 top-0 h-full w-[2px] bg-neutral-200" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-6 top-0 h-full w-[2px] origin-top bg-black"
          />

          <div className="space-y-16">
            {data.items.map((item, i) => (
              <div key={item.title} className="group relative pl-20">
                <motion.div
                  className="absolute left-0 top-1 flex h-12 w-12 items-center justify-center rounded-full bg-black font-bold text-white ring-8 ring-[#F7F6F3] transition-transform duration-500 group-hover:scale-110"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.div>
                <FadeUp y={24}>
                  <h3 className="text-3xl font-bold transition-transform duration-500 group-hover:translate-x-2">
                    {item.title}
                  </h3>
                  <p className="mt-5 max-w-3xl leading-8 text-neutral-600">{item.description}</p>
                </FadeUp>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
