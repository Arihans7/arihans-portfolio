import {
  Monitor,
  Server,
  Database,
  BrainCircuit,
  LayoutDashboard,
  User,
} from "lucide-react";

import SectionTitle from "./SectionTitle";

const architecture = [
  {
    icon: User,
    title: "User",
    description: "Starts a conversation with MANAS.",
  },
  {
    icon: Monitor,
    title: "Next.js Frontend",
    description: "Responsive interface built using React and Tailwind CSS.",
  },
  {
    icon: Server,
    title: "Flask Backend",
    description: "Handles authentication, APIs and AI requests.",
  },
  {
    icon: BrainCircuit,
    title: "OpenAI Engine",
    description: "Emotion analysis and intelligent response generation.",
  },
  {
    icon: Database,
    title: "MySQL Database",
    description: "Stores users, journals, conversations and mood history.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    description: "Displays analytics and emotional progress.",
  },
];

export default function ArchitectureSection() {
  return (
    <section className="bg-black py-40 text-white">

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">

        <SectionTitle
          eyebrow="Architecture"
          title="Built with a scalable modular architecture."
          description="Every component has a dedicated responsibility, making MANAS scalable, maintainable and easy to extend."
          light
        />

        <div className="mt-24 flex flex-col items-center">

          {architecture.map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex w-full max-w-2xl flex-col items-center"
              >

                <div className="group w-full rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:bg-white/10">

                  <div className="flex items-center gap-5">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-black transition duration-500 group-hover:rotate-6">

                      <Icon size={30} />

                    </div>

                    <div>

                      <h3 className="text-2xl font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-neutral-300">
                        {item.description}
                      </p>

                    </div>

                  </div>

                </div>

                {index !== architecture.length - 1 && (
                  <div className="h-16 w-[2px] bg-white/20" />
                )}

              </div>
            );

          })}

        </div>

      </div>

    </section>
  );
}