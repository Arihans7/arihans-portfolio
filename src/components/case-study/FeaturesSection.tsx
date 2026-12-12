"use client";

import SectionTitle from "./SectionTitle";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";
import { ICONS } from "./icons";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function FeaturesSection({ data }: { data: CaseStudy["features"] }) {
  return (
    <section className="py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="Key Features" title={data.title} description={data.description} />

        <div className="mt-24 grid gap-6 lg:auto-rows-[minmax(300px,auto)] lg:grid-cols-3">
          {[...data.items.filter((f) => !f.wide), ...data.items.filter((f) => f.wide)].map((feature, i) => {
            const Icon = ICONS[feature.icon];
            const span = feature.wide ? "lg:col-span-3" : feature.large ? "lg:col-span-2" : "";
            return (
              <FadeUp key={feature.title} delay={(i % 3) * 0.1} className={`h-full ${span}`}>
                <SpotlightCard
                  tilt={3}
                  className="h-full rounded-[32px] border border-neutral-200 bg-white p-10 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={30} />
                    </div>
                    <span className="text-outline text-5xl font-black text-neutral-300 transition-colors duration-500 group-hover:text-neutral-900">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-8 text-3xl font-bold">{feature.title}</h3>
                  <p className="mt-5 max-w-2xl leading-8 text-neutral-600">{feature.desc}</p>
                </SpotlightCard>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
