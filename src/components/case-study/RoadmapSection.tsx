import SectionTitle from "./SectionTitle";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function RoadmapSection({ data }: { data: CaseStudy["roadmap"] }) {
  return (
    <section className="bg-neutral-950 py-40 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="Future Roadmap" title={data.title} description={data.description} light />

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, index) => (
            <FadeUp key={item} delay={(index % 3) * 0.1} className="h-full">
              <SpotlightCard
                dark
                className="h-full rounded-[32px] border border-white/10 bg-white/5 p-10 transition-all duration-500 hover:-translate-y-2 hover:border-white/20"
              >
                <span className="text-outline text-5xl font-black text-neutral-500 transition-colors duration-500 group-hover:text-white">
                  0{index + 1}
                </span>
                <h3 className="mt-8 text-2xl font-bold">{item}</h3>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
