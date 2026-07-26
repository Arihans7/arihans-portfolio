import {
  User,
  MessageCircle,
  BrainCircuit,
  Database,
  Bot,
  BarChart3,
} from "lucide-react";

import SectionTitle from "./SectionTitle";

const workflow = [
  {
    icon: User,
    title: "User",
    description: "Starts a conversation.",
  },
  {
    icon: MessageCircle,
    title: "Message",
    description: "User sends thoughts or feelings.",
  },
  {
    icon: BrainCircuit,
    title: "Emotion Analysis",
    description: "Detects emotional state using NLP.",
  },
  {
    icon: Database,
    title: "Context Memory",
    description: "Reads previous conversations and mood history.",
  },
  {
    icon: Bot,
    title: "AI Response",
    description: "Generates personalized support.",
  },
  {
    icon: BarChart3,
    title: "Mood Dashboard",
    description: "Updates emotional analytics.",
  },
];

export default function WorkflowSection() {
  return (
    <section className="py-40">

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">

        <SectionTitle
          eyebrow="AI Workflow"
          title="How every conversation is processed."
          description="Every interaction follows a structured AI pipeline that understands emotion, preserves context, and generates meaningful responses."
        />

        <div className="mt-24 flex flex-col gap-10">

          {workflow.map((step, index) => {

            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="flex flex-col items-center"
              >

                <div className="group flex w-full max-w-5xl items-center gap-8 rounded-[32px] border border-neutral-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-black text-white transition duration-500 group-hover:rotate-6">

                    <Icon size={36} />

                  </div>

                  <div>

                    <h3 className="text-3xl font-bold">
                      {step.title}
                    </h3>

                    <p className="mt-3 leading-8 text-neutral-600">
                      {step.description}
                    </p>

                  </div>

                </div>

                {index !== workflow.length - 1 && (
                  <div className="h-12 w-[2px] bg-neutral-300" />
                )}

              </div>
            );

          })}

        </div>

      </div>

    </section>
  );
}