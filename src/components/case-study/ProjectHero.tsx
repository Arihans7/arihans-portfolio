import Image from "next/image";
import Link from "next/link";

export default function ProjectHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black text-white">

      {/* Background Image */}
      <Image
        src="/images/manas.png"
        alt="MANAS"
        fill
        priority
        className="object-cover opacity-30"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">

        <p className="uppercase tracking-[0.4em] text-neutral-400">
          AI PRODUCT CASE STUDY
        </p>

        <h1 className="mt-6 text-7xl font-black leading-none md:text-8xl lg:text-[140px]">
          MANAS
        </h1>

        <p className="mt-10 max-w-2xl text-xl leading-9 text-neutral-300">
          An emotionally adaptive AI companion designed to support
          mental wellness through intelligent conversations,
          mood tracking, and personalized insights.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">

          {[
            "Next.js",
            "React",
            "Python",
            "Flask",
            "OpenAI",
            "Tailwind",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur"
            >
              {item}
            </span>
          ))}

        </div>

        <div className="mt-14 flex gap-4">

          <a
            href="https://github.com/Arihans7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:border-white"
          
          >
            View GitHub
          </a>

          <Link
            href="/"
className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:border-white"          >
            Back to Portfolio
          </Link>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center">

        <div className="animate-bounce text-3xl">
          ↓
        </div>

        <p className="mt-2 text-xs uppercase tracking-[0.4em] text-neutral-400">
          Scroll
        </p>

      </div>

    </section>
  );
}