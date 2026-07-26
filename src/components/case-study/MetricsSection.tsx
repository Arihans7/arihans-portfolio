import SectionTitle from "./SectionTitle";

const metrics = [
  {
    value: "6+",
    label: "Core Features",
  },
  {
    value: "24/7",
    label: "AI Availability",
  },
  {
    value: "<2s",
    label: "Target Response Time",
  },
  {
    value: "100%",
    label: "Responsive Design",
  },
];

export default function MetricsSection() {
  return (
    <section className="bg-black py-40 text-white">

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">

        <SectionTitle
          eyebrow="Project Highlights"
          title="Key goals and technical objectives."
          description="These values represent the design goals and capabilities of the current MANAS prototype."
          light
        />

        <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:bg-white/10"
            >
              <h3 className="text-6xl font-black">
                {metric.value}
              </h3>

              <p className="mt-6 text-neutral-300">
                {metric.label}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}