import FadeUp from "../animations/FadeUp";
import TextReveal from "../animations/TextReveal";
import Magnetic from "../animations/Magnetic";
import PillLink from "../ui/PillLink";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function CTASection({ study }: { study: CaseStudy }) {
  const { cta } = study;
  return (
    <section className="py-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <FadeUp y={16}>
          <p className="uppercase tracking-[0.35em] text-neutral-500">{cta.eyebrow}</p>
        </FadeUp>

        <TextReveal
          as="h2"
          text={cta.title}
          stagger={0.06}
          className="mt-8 text-5xl font-black leading-tight tracking-[-0.04em] md:text-6xl"
        />

        <FadeUp delay={0.3}>
          <p className="mx-auto mt-10 max-w-2xl text-xl leading-9 text-neutral-600">
            {cta.description}
          </p>
        </FadeUp>

        <FadeUp delay={0.45}>
          <div className="mt-16 flex flex-wrap justify-center gap-5">
            {study.live && (
              <Magnetic>
                <PillLink href={study.live} external className="px-8 py-4 text-base">
                  Visit Live Site
                </PillLink>
              </Magnetic>
            )}
            <Magnetic>
              <PillLink href={study.github} external className="px-8 py-4 text-base">
                View GitHub
              </PillLink>
            </Magnetic>
            <Magnetic>
              <PillLink href="/#projects" className="px-8 py-4 text-base">
                Back to Portfolio
              </PillLink>
            </Magnetic>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
