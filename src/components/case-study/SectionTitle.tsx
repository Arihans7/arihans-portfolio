import FadeUp from "../animations/FadeUp";
import TextReveal from "../animations/TextReveal";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  light = false,
}: SectionTitleProps) {
  return (
    <div className="max-w-4xl">
      <FadeUp y={16}>
        <p
          className={`text-sm uppercase tracking-[0.35em] ${
            light ? "text-neutral-400" : "text-neutral-500"
          }`}
        >
          {eyebrow}
        </p>
      </FadeUp>

      <TextReveal
        as="h2"
        text={title}
        stagger={0.04}
        className={`mt-6 text-5xl font-black leading-tight md:text-6xl ${
          light ? "text-white" : "text-neutral-900"
        }`}
      />

      {description && (
        <FadeUp delay={0.25}>
          <p
            className={`mt-8 max-w-3xl text-xl leading-9 ${
              light ? "text-neutral-300" : "text-neutral-600"
            }`}
          >
            {description}
          </p>
        </FadeUp>
      )}
    </div>
  );
}
