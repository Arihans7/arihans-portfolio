interface Props {
  subtitle: string;
  title: string;
}

export default function SectionHeading({
  subtitle,
  title,
}: Props) {
  return (
    <div className="mb-16">

      <p className="mb-3 text-xs uppercase tracking-[0.35em] text-neutral-500">
        {subtitle}
      </p>

      <h2 className="max-w-2xl text-5xl font-black leading-[1] tracking-[-0.05em] md:text-6xl">
        {title}
      </h2>

    </div>
  );
}