import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/src/data/caseStudies";
import CaseStudyNav from "@/src/components/case-study/CaseStudyNav";
import ProjectHero from "@/src/components/case-study/ProjectHero";
import ProblemSection from "@/src/components/case-study/ProblemSection";
import SolutionSection from "@/src/components/case-study/SolutionSection";
import FeaturesSection from "@/src/components/case-study/FeaturesSection";
import ArchitectureSection from "@/src/components/case-study/ArchitectureSection";
import WorkflowSection from "@/src/components/case-study/WorkflowSection";
import MetricsSection from "@/src/components/case-study/MetricsSection";
import TimelineSection from "@/src/components/case-study/TimelineSection";
import RoadmapSection from "@/src/components/case-study/RoadmapSection";
import CTASection from "@/src/components/case-study/CTASection";
import NextProject from "@/src/components/case-study/NextProject";
import Footer from "@/src/components/layout/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.title} Case Study`,
    description: study.tagline,
    openGraph: { title: `${study.title} Case Study | Arihans Khot`, description: study.tagline, url: `/projects/${study.slug}` },
  };
}

export default async function CaseStudyPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <CaseStudyNav title={study.title} />
      <main id="main" className="bg-[#F7F6F3]">
        <ProjectHero study={study} />
        <ProblemSection data={study.problem} />
        <SolutionSection data={study.solution} />
        <FeaturesSection data={study.features} />
        <ArchitectureSection data={study.architecture} />
        <WorkflowSection data={study.workflow} />
        <MetricsSection data={study.metrics} />
        <TimelineSection data={study.timeline} />
        <RoadmapSection data={study.roadmap} />
        <CTASection study={study} />
        {next.slug !== study.slug && <NextProject study={next} />}
      </main>
      <Footer />
    </>
  );
}
