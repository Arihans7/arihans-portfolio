import {
  Brain,
  MessageCircle,
  HeartPulse,
  BookOpen,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

import SectionTitle from "./SectionTitle";

const features = [
  {
    title: "AI Conversations",
    desc: "Natural and emotionally aware conversations powered by AI.",
    icon: MessageCircle,
    large: true,
  },
  {
    title: "Mood Tracking",
    desc: "Track emotional patterns and daily wellness progress.",
    icon: HeartPulse,
  },
  {
    title: "Daily Journal",
    desc: "Private journaling with intelligent reflections.",
    icon: BookOpen,
  },
  {
    title: "Emotion Analysis",
    desc: "Detect emotional state using NLP techniques.",
    icon: Brain,
    wide: true,
  },
  {
    title: "Analytics Dashboard",
    desc: "Visual insights into emotional trends.",
    icon: BarChart3,
  },
  {
    title: "Privacy First",
    desc: "Secure storage and user-first data protection.",
    icon: ShieldCheck,
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-40">

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">

        <SectionTitle
          eyebrow="Key Features"
          title="Designed around people, powered by AI."
          description="Every feature in MANAS was created with one goal: making emotional support more accessible, intelligent, and meaningful."
        />

        <div className="mt-24 grid auto-rows-[260px] gap-6 lg:grid-cols-3">

          {features.map((feature) => {

            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className={`
                  group
                  rounded-[32px]
                  border
                  border-neutral-200
                  bg-white
                  p-10
                  shadow-sm
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:shadow-2xl

                  ${feature.large ? "lg:col-span-2" : ""}

                  ${feature.wide ? "lg:col-span-3" : ""}
                `}
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white transition duration-500 group-hover:rotate-6">

                  <Icon size={30} />

                </div>

                <h3 className="mt-8 text-3xl font-bold">

                  {feature.title}

                </h3>

                <p className="mt-5 max-w-md leading-8 text-neutral-600">

                  {feature.desc}

                </p>

              </div>
            );

          })}

        </div>

      </div>

    </section>
  );
}