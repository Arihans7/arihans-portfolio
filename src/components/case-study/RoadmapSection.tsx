import SectionTitle from "./SectionTitle";

const roadmap = [
  "Voice Conversations",
  "Emotion Recognition",
  "Personal AI Coach",
  "Therapist Dashboard",
  "Wearable Integration",
  "Multilingual Support",
];

export default function RoadmapSection() {
  return (
    <section className="bg-neutral-950 py-40 text-white">

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">

        <SectionTitle
          eyebrow="Future Roadmap"
          title="Where MANAS is heading next."
          description="The long-term vision is to build a complete AI-powered mental wellness ecosystem."
          light
        />

        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {roadmap.map((item, index) => (

            <div
              key={item}
              className="rounded-[32px] border border-white/10 bg-white/5 p-10 transition duration-500 hover:-translate-y-2 hover:bg-white/10"
            >

              <span className="text-5xl font-black text-neutral-500">

                0{index + 1}

              </span>

              <h3 className="mt-8 text-2xl font-bold">

                {item}

              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}