import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-40">

      <div className="mx-auto max-w-4xl px-6 text-center">

        <p className="uppercase tracking-[0.35em] text-neutral-500">
          Final Thoughts
        </p>

        <h2 className="mt-8 text-6xl font-black leading-tight">
          MANAS is just the beginning.
        </h2>

        <p className="mx-auto mt-10 max-w-2xl text-xl leading-9 text-neutral-600">
          This project represents our vision of combining Artificial
          Intelligence with empathy to build technology that genuinely
          improves people's lives.
        </p>

        <div className="mt-16 flex flex-wrap justify-center gap-5">

          <a
  href="https://github.com/Arihans7"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center justify-center rounded-full border border-neutral-400 bg-[#F7F5F2] px-8 py-4 font-semibold text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-xl"
>
  View GitHub
</a>

          <Link
            href="/"
className="inline-flex items-center justify-center rounded-full border border-neutral-400 bg-[#F7F5F2] px-8 py-4 font-semibold text-black shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:shadow-xl"          >
            Back to Portfolio
          </Link>

        </div>

      </div>

    </section>
  );
}