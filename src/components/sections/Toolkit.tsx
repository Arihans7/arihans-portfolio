import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";

import { Monitor, Server, BrainCircuit, Wrench } from "lucide-react";

const toolkit = [
  {
    icon: Monitor,
    title: "Frontend",
    description: "Building fast, responsive and beautiful user interfaces.",
    tech: ["React", "Next.js", "Tailwind", "TypeScript"],
  },
  {
    icon: Server,
    title: "Backend",
    description: "Designing scalable APIs and server-side applications.",
    tech: ["Node.js", "Express", "PHP", "MySQL"],
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description: "Developing intelligent systems using modern AI tools.",
    tech: ["Python", "TensorFlow", "OpenCV", "OpenAI API"],
  },
  {
    icon: Wrench,
    title: "Tools",
    description: "Everyday tools that power my development workflow.",
    tech: ["Git", "GitHub", "VS Code", "Figma"],
  },
];

export default function Toolkit() {
  return (
    <section id="toolkit" className="py-32">
      <Container>
        <SectionHeading
          subtitle="My Toolkit"
          title="Technologies I use to design, build and deploy modern applications."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {toolkit.map((item, i) => {
            const Icon = item.icon;

            return (
              <FadeUp key={item.title} delay={(i % 2) * 0.12}>
                <SpotlightCard className="h-full rounded-3xl border border-neutral-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-neutral-300 hover:shadow-2xl">
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={28} />
                    </div>
                    <span className="text-outline text-5xl font-black text-neutral-300 transition-colors duration-500 group-hover:text-neutral-900">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>

                  <p className="mt-4 leading-7 text-neutral-600">{item.description}</p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {item.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-neutral-300 px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-black hover:bg-black hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </FadeUp>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
