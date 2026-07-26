import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FadeUp from "../animations/FadeUp";
const stats = [
  {
    value: "02+",
    label: "Projects",
  },
  {
    value: "02",
    label: "Internships",
  },
  {
    value: "2027",
    label: "Graduation",
  },
];

export default function About() {
  return (
    <section id="about" className="py-32">
      <Container>
<FadeUp>
        <SectionHeading
          subtitle="About"
          title="Designing AI products with clean engineering and thoughtful user experiences."
        />
</FadeUp>
<FadeUp>
        <div className="grid gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <p className="text-xl leading-9 text-neutral-600">

              I'm Arihans Khot, a final-year Information Technology
              student passionate about Full Stack Development,
              Artificial Intelligence, and creating software that
              solves meaningful real-world problems.

            </p>

            <p className="mt-8 text-xl leading-9 text-neutral-600">

              I enjoy building premium digital products that combine
              modern interfaces, scalable architecture, and intelligent
              user experiences.

            </p>

          </div>

          {/* RIGHT */}

          <div className="grid gap-6">

            {stats.map((item) => (

              <div
                key={item.label}
                className="rounded-3xl bg-white p-10 shadow-sm transition hover:shadow-xl"
              >

                <h3 className="text-6xl font-black">
                  {item.value}
                </h3>

                <p className="mt-3 text-neutral-500">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

        </div>
</FadeUp>
      </Container>
    </section>
  );
}