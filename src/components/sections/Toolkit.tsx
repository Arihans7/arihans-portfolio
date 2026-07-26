import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FadeUp from "../animations/FadeUp";

import {
  Monitor,
  Server,
  BrainCircuit,
  Wrench,
} from "lucide-react";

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

        <FadeUp>
          <SectionHeading
            subtitle="My Toolkit"
            title="Technologies I use to design, build and deploy modern applications."
          />
        </FadeUp>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {toolkit.map((item) => {

            const Icon = item.icon;

            return (
              <FadeUp key={item.title}>
                <div className="group rounded-3xl border border-neutral-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white transition duration-300 group-hover:rotate-6">

                    <Icon size={28} />

                  </div>

                  <h3 className="mt-6 text-2xl font-bold">

                    {item.title}

                  </h3>

                  <p className="mt-4 leading-7 text-neutral-600">

                    {item.description}

                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">

                    {item.tech.map((tech) => (

                      <span
                        key={tech}
                        className="rounded-full border border-neutral-300 px-4 py-2 text-sm transition hover:border-black hover:bg-black hover:text-white"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                </div>
              </FadeUp>
            );

          })}

        </div>

      </Container>
    </section>
  );
}