import Image from "next/image";
import SectionTitle from "./SectionTitle";

export default function ProblemSection() {
  return (
    <section className="py-40">

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-16">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <SectionTitle
              eyebrow="The Problem"
              title="Mental health support isn't always available when people need it most."
              description="Millions of people experience stress, anxiety, burnout, and loneliness but hesitate to seek help because of accessibility, cost, or stigma. Most digital solutions provide static content rather than understanding how users actually feel."
            />

          </div>

          {/* RIGHT */}

          <div>

            <div className="overflow-hidden rounded-[32px] shadow-2xl">

              <Image
                src="/images/problem.png"
                alt="Problem"
                width={900}
                height={900}
                className="h-[600px] w-full object-cover"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}