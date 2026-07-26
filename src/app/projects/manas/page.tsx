import ProjectHero from "@/src/components/case-study/ProjectHero";
import ProblemSection from "@/src/components/case-study/ProblemSection";
import SolutionSection from "@/src/components/case-study/SolutionSection";
import FeaturesSection from "@/src/components/case-study/FeaturesSection";
import ArchitectureSection from "@/src/components/case-study/ArchitectureSection";
import  WorkflowSection  from "@/src/components/case-study/WorkflowSection";
import MetricsSection from "@/src/components/case-study/MetricsSection";
import TimelineSection from "@/src/components/case-study/TimelineSection";
import RoadmapSection from "@/src/components/case-study/RoadmapSection";
import CTASection from "@/src/components/case-study/CTASection";

export default function ManasPage() {
  return (
    <main className="bg-[#F7F6F3]">
      <ProjectHero />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <ArchitectureSection />
      <WorkflowSection />
      <MetricsSection />
      <TimelineSection />
      <RoadmapSection />
      <CTASection />
    </main>
  );
}