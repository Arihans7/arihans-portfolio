"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";

const experiences = [
  {
    year: "2025",
    period: "Jul 2025 – Dec 2025 · Remote",
    role: "Web Development Intern",
    company: "PugArch Technology",
    description:
      "Built responsive web pages with modern frontend technologies, improved usability through UI/UX and layout work, optimised site performance, and took part in testing and deploying client-facing web applications.",
    tech: ["React", "Next.js", "PHP", "MySQL"],
  },
  {
    year: "2023",
    period: "2023 · 3 Months",
    role: "Software Development Intern",
    company: "Orange Code Technologies",
    description:
      "Developed responsive web applications with HTML, CSS, JavaScript, PHP and MySQL, designed intuitive interfaces, and helped debug, test and ship features while improving performance with the team.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.6"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience" className="py-32">
      <Container>
        <SectionHeading
          subtitle="Experience"
          title="The experiences that shaped my journey as a software engineer."
        />

        <div ref={ref} className="relative mt-20 pl-10 md:pl-20">
          {/* Timeline track + animated progress */}
          <div className="absolute left-[7px] top-0 h-full w-px bg-neutral-200 md:left-[23px]" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-black md:left-[23px]"
          />

          <div className="space-y-12">
            {experiences.map((item) => (
              <div key={item.company} className="relative">
                <motion.span
                  className="absolute -left-10 top-12 flex h-4 w-4 items-center justify-center rounded-full border-2 border-black bg-[#f7f6f3] md:-left-20 md:ml-4"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-black" />
                </motion.span>

                <FadeUp>
                  <SpotlightCard
                    tilt={3}
                    className="rounded-3xl border border-neutral-200 bg-white p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-neutral-500">
                          {item.period}
                        </p>
                        <h3 className="mt-4 text-3xl font-bold">{item.role}</h3>
                        <p className="mt-2 text-lg text-neutral-500">{item.company}</p>
                      </div>
                      <span className="text-outline text-6xl font-black leading-none text-neutral-200 transition-colors duration-500 group-hover:text-neutral-900">
                        {item.year.slice(2)}
                      </span>
                    </div>

                    <p className="mt-6 max-w-3xl leading-8 text-neutral-600">
                      {item.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                      {item.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-neutral-300 px-4 py-2 text-sm transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </FadeUp>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
