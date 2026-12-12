import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FadeUp from "../animations/FadeUp";
import ScrollText from "../animations/ScrollText";
import CountUp from "../animations/CountUp";
import SpotlightCard from "../animations/SpotlightCard";

const stats = [
  { to: 6, pad: 2, suffix: "+", label: "Projects Built" },
  { to: 2, pad: 2, suffix: "", label: "Internships" },
  { to: 2027, from: 2000, pad: 0, suffix: "", label: "Graduation" },
];

export default function About() {
  return (
    <section id="about" className="py-32">
      <Container>
        <SectionHeading
          subtitle="About"
          title="Designing AI products with clean engineering and thoughtful user experiences."
        />

        <div className="grid gap-20 lg:grid-cols-2">
          {/* LEFT */}
          <div>
            <ScrollText
              className="text-2xl font-medium leading-[1.6] text-neutral-900"
              text="I'm Arihans Khot, a final-year Information Technology student passionate about Full Stack Development, Artificial Intelligence, and creating software that solves meaningful real-world problems."
            />
            <ScrollText
              className="mt-8 text-2xl font-medium leading-[1.6] text-neutral-900"
              text="I enjoy building premium digital products that combine modern interfaces, scalable architecture, and intelligent user experiences."
            />
          </div>

          {/* RIGHT */}
          <div className="grid gap-6">
            {stats.map((item, i) => (
              <FadeUp key={item.label} delay={i * 0.12}>
                <SpotlightCard className="rounded-3xl border border-neutral-200/70 bg-white p-10 shadow-sm transition-shadow duration-500 hover:shadow-2xl">
                  <div className="flex items-end justify-between">
                    <h3 className="text-6xl font-black tracking-[-0.04em]">
                      <CountUp
                        to={item.to}
                        from={item.from}
                        pad={item.pad}
                        suffix={item.suffix}
                      />
                    </h3>
                    <span className="text-sm text-neutral-400">0{i + 1}</span>
                  </div>
                  <p className="mt-3 text-neutral-500">{item.label}</p>
                </SpotlightCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
