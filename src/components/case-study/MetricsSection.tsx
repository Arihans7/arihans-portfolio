import SectionTitle from "./SectionTitle";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";
import CountUp from "../animations/CountUp";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function MetricsSection({ data }: { data: CaseStudy["metrics"] }) {
  return (
    <section className="bg-black py-40 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="Project Highlights" title={data.title} description={data.description} light />

        <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {data.items.map((metric, i) => (
            <FadeUp key={metric.label} delay={i * 0.1} className="h-full">
              <SpotlightCard
                dark
                className="h-full rounded-[32px] border border-white/10 bg-white/5 p-10 text-center backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-white/20"
              >
                <h3 className="text-6xl font-black tracking-[-0.04em]">
                  {metric.count ? <CountUp {...metric.count} /> : metric.value}
                </h3>
                <p className="mt-6 text-neutral-300">{metric.label}</p>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
