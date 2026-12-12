"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionTitle from "./SectionTitle";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function SolutionSection({ data }: { data: CaseStudy["solution"] }) {
  return (
    <section className="bg-black py-40 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="The Solution" title={data.title} description={data.description} light />

        <div className="mt-24 grid gap-8 md:grid-cols-3">
          {data.items.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.12} className="h-full">
              <SpotlightCard
                dark
                className="h-full rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-white/20"
              >
                <motion.div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black"
                  initial={{ scale: 0, rotate: -45 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.3 + i * 0.12 }}
                >
                  <Check size={26} strokeWidth={3} />
                </motion.div>
                <h3 className="mt-8 text-2xl font-bold">{item.title}</h3>
                <p className="mt-5 leading-8 text-neutral-300">{item.description}</p>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
