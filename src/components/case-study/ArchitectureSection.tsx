import SectionTitle from "./SectionTitle";
import FlowList from "./FlowList";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function ArchitectureSection({ data }: { data: CaseStudy["architecture"] }) {
  return (
    <section className="bg-black py-40 text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="Architecture" title={data.title} description={data.description} light />
        <FlowList steps={data.items} dark />
      </div>
    </section>
  );
}
