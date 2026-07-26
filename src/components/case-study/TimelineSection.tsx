import SectionTitle from "./SectionTitle";

const timeline = [
  {
    phase: "01",
    title: "Research",
    description:
      "Studied existing mental health platforms, AI assistants, and user pain points.",
  },
  {
    phase: "02",
    title: "Planning",
    description:
      "Designed system architecture, user flows, database structure, and project roadmap.",
  },
  {
    phase: "03",
    title: "UI / UX Design",
    description:
      "Created modern, accessible interfaces focused on clarity and ease of use.",
  },
  {
    phase: "04",
    title: "Development",
    description:
      "Built frontend, backend APIs, authentication, and integrated the AI workflow.",
  },
  {
    phase: "05",
    title: "Testing",
    description:
      "Validated functionality, optimized performance, and refined user experience.",
  },
  {
    phase: "06",
    title: "Future Expansion",
    description:
      "Planning voice AI, multilingual support, therapist integration, and mobile apps.",
  },
];

export default function TimelineSection() {
  return (
    <section className="py-40">

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">

        <SectionTitle
          eyebrow="Development Journey"
          title="From idea to intelligent product."
          description="The complete journey of building MANAS from research to deployment."
        />

        <div className="relative mt-24">

          <div className="absolute left-6 top-0 h-full w-[2px] bg-neutral-300" />

          <div className="space-y-16">

            {timeline.map((item) => (

              <div
                key={item.phase}
                className="relative pl-20"
              >

                <div className="absolute left-0 top-2 flex h-12 w-12 items-center justify-center rounded-full bg-black font-bold text-white">

                  {item.phase}

                </div>

                <h3 className="text-3xl font-bold">

                  {item.title}

                </h3>

                <p className="mt-5 max-w-3xl leading-8 text-neutral-600">

                  {item.description}

                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}