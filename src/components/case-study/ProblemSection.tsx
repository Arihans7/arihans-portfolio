import SectionTitle from "./SectionTitle";
import RevealImage from "./RevealImage";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function ProblemSection({ data }: { data: CaseStudy["problem"] }) {
  return (
    <section className="py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          <SectionTitle eyebrow={data.eyebrow} title={data.title} description={data.description} />
          <RevealImage src={data.image} alt={data.imageAlt} className="h-[460px] md:h-[600px]" />
        </div>
      </div>
    </section>
  );
}
