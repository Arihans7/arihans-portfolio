"use client";

import { motion } from "framer-motion";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";
import { ICONS } from "./icons";
import type { FlowStep } from "@/src/data/caseStudies";
import { EASE } from "@/src/lib/motion";

/** Vertical pipeline of steps; connectors draw in as each one scrolls into view. */
export default function FlowList({ steps, dark = false }: { steps: FlowStep[]; dark?: boolean }) {
  return (
    <div className="mt-24 flex flex-col items-center">
      {steps.map((step, index) => {
        const Icon = ICONS[step.icon];
        return (
          <div key={step.title} className="flex w-full max-w-3xl flex-col items-center">
            <FadeUp className="w-full">
              <SpotlightCard
                dark={dark}
                tilt={3}
                className={`w-full rounded-[32px] border p-8 transition-all duration-500 hover:-translate-y-1 ${
                  dark
                    ? "border-white/10 bg-white/5 backdrop-blur hover:border-white/20"
                    : "border-neutral-200 bg-white hover:shadow-2xl"
                }`}
              >
                <div className="flex items-center gap-6">
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 ${
                      dark ? "bg-white text-black" : "bg-black text-white"
                    }`}
                  >
                    <Icon size={30} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                    <p className={`mt-2 leading-7 ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
                      {step.description}
                    </p>
                  </div>
                  <span
                    className={`hidden text-sm tabular-nums sm:block ${
                      dark ? "text-neutral-500" : "text-neutral-400"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </SpotlightCard>
            </FadeUp>

            {index !== steps.length - 1 && (
              <div className={`relative h-16 w-[2px] ${dark ? "bg-white/10" : "bg-neutral-200"}`}>
                <motion.div
                  className={`absolute inset-0 origin-top ${dark ? "bg-white" : "bg-black"}`}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
