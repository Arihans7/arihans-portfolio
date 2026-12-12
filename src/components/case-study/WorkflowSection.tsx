import SectionTitle from "./SectionTitle";
import FlowList from "./FlowList";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function WorkflowSection({ data }: { data: CaseStudy["workflow"] }) {
  return (
    <section className="py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">
        <SectionTitle eyebrow="Workflow" title={data.title} description={data.description} />
        <FlowList steps={data.items} />
      </div>
    </section>
  );
}
