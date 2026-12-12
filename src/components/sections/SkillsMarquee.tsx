import Marquee from "../animations/Marquee";

const skills = [
  "Full Stack Development",
  "Artificial Intelligence",
  "UI Engineering",
  "Next.js",
  "Python",
  "Product Design",
];

export default function SkillsMarquee() {
  return (
    <section
      aria-label="Skills"
      className="relative h-[220px] overflow-hidden md:h-[300px]"
    >
      {/* Back band (outlined, reverse direction) */}
      <div className="absolute left-[-5vw] top-1/2 w-[110vw] -translate-y-1/2 rotate-[2deg] border-y border-neutral-300 bg-[#efeee9] py-4 text-neutral-400">
        <Marquee
          items={skills}
          baseVelocity={-1.5}
          className="text-2xl font-semibold uppercase tracking-[0.1em] md:text-3xl"
        />
      </div>
      {/* Front band */}
      <div className="absolute left-[-5vw] top-1/2 w-[110vw] -translate-y-1/2 -rotate-2 bg-black py-6 text-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
        <Marquee
          items={skills}
          className="text-4xl font-black uppercase tracking-[-0.04em] md:text-6xl"
        />
      </div>
    </section>
  );
}
