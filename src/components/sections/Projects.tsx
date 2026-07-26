import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FadeUp from "../animations/FadeUp";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "MANAS",
    year: "2026",
    type: "AI Mental Health Companion (Case Study)",
    image: "/images/manas.png",
    description:
      "An AI-powered emotional wellness platform designed to provide personalized conversations, mood tracking, and intelligent mental health support.",
    tech: ["Next.js", "React", "Python", "OpenAI"],
    github: "https://github.com/Arihans7/manas",
    live: "#",
    caseStudy: "/projects/manas",
    featured: true,
  },
  {
    title: "Ayurveda Platform",
    year: "2025",
    type: "Healthcare Web Platform",
    image: "/images/ayurveda.png",
    description:
      "A premium healthcare experience promoting Ayurvedic treatments with elegant UI and responsive design.",
    tech: ["React", "PHP", "MySQL", "Bootstrap"],
    github: "https://github.com/Arihans7/Ayur-Veda",
    live: "https://aayaurveda.netlify.app/",
    caseStudy: null,
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32">
      <Container>
        <FadeUp>
          <SectionHeading
            subtitle="Featured Work"
            title="Selected Projects"
          />
        </FadeUp>

        <div className="mt-20 space-y-24">
          {projects.map((project) => (
            <FadeUp key={project.title}>
              <article className="group grid items-center gap-12 lg:grid-cols-2">

                {/* LEFT */}
                <div className="relative overflow-hidden rounded-3xl shadow-xl">

                  {project.featured && (
                    <div className="absolute left-6 top-6 z-10 rounded-full bg-black px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">
                      ⭐ Featured
                    </div>
                  )}

                  <Image
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={800}
                    className="h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* RIGHT */}
                <div>

                  <p className="text-sm uppercase tracking-[0.35em] text-neutral-500">
                    {project.year}
                  </p>

                  <h3 className="mt-4 text-5xl font-black">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-xl text-neutral-500">
                    {project.type}
                  </p>

                  <p className="mt-8 max-w-lg leading-8 text-neutral-600">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 transition-all duration-300 hover:bg-black hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="mt-8 flex flex-wrap gap-4">

                    {project.caseStudy ? (
                      <Link
                        href={project.caseStudy}
                       className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-[#F7F5F2] px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-lg">
                        📖 Case Study
                      </Link>
                    ) : (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-[#F7F5F2] px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-lg"
                                       >
                        🌐 Live Demo
                      </a>
                    )}

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-[#F7F5F2] px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-lg"
                   >
                      💻 GitHub
                    </a>

                  </div>

                </div>

              </article>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}