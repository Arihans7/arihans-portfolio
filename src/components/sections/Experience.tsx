import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FadeUp from "../animations/FadeUp";

export default function Experience() {
  const experiences = [
    {
      year: "2025",
      role: "Full Stack Developer Intern",
      company: "PugArch Technology",
      description:
        "Worked on responsive web applications, REST APIs, UI development, and modern frontend technologies while collaborating with the development team.",
      tech: ["React", "Next.js", "PHP", "MySQL"],
    },
    {
      year: "2023",
      role: "Web Development Intern",
      company: "Orange Code",
      description:
        "Developed responsive websites, implemented UI components, and strengthened frontend development skills through client-based projects.",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    },
  ];

  return (
    <section id="experience" className="py-32">
      <Container>
        <FadeUp>
          <SectionHeading
            subtitle="Experience"
            title="The experiences that shaped my journey as a software engineer."
          />
        </FadeUp>

        <div className="mt-20 space-y-8">
          {experiences.map((item) => (
            <FadeUp key={item.company}>
              <div className="rounded-3xl border border-neutral-200 bg-white p-10 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <p className="text-sm uppercase tracking-[0.35em] text-neutral-500">
                  {item.year}
                </p>

                <h3 className="mt-4 text-3xl font-bold">
                  {item.role}
                </h3>

                <p className="mt-2 text-lg text-neutral-500">
                  {item.company}
                </p>

                <p className="mt-6 max-w-3xl leading-8 text-neutral-600">
                  {item.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {item.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-neutral-300 px-4 py-2 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}