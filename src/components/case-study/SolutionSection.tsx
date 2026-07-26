import SectionTitle from "./SectionTitle";

const solutions = [
  {
    title: "Emotion Aware AI",
    description:
      "Understands emotional tone and adapts conversations instead of giving generic responses.",
  },
  {
    title: "Mood Tracking",
    description:
      "Records emotional trends and provides meaningful insights over time.",
  },
  {
    title: "Personalized Guidance",
    description:
      "Offers recommendations based on previous conversations and emotional patterns.",
  },
];

export default function SolutionSection() {
  return (
    <section className="bg-black py-40 text-white">

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">

        <SectionTitle
          eyebrow="The Solution"
          title="An AI companion that understands emotions instead of simply answering questions."
          description="MANAS combines Artificial Intelligence, Natural Language Processing, and behavioral insights to create meaningful conversations that support emotional well-being."
          light
        />

        <div className="mt-24 grid gap-8 md:grid-cols-3">

          {solutions.map((item) => (
            <div
              key={item.title}
              className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:bg-white/10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl font-black text-black">
                ✓
              </div>

              <h3 className="mt-8 text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-5 leading-8 text-neutral-300">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}