import Container from "../ui/Container";
import Button from "../ui/Button";
import Image from "next/image";
import FadeUp from "../animations/FadeUp";
export default function Hero() {
  return (
    <section className="flex min-h-screen items-center pt-28 pb-20">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}
          <FadeUp>
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.4em] text-neutral-500">
              Full Stack Developer • AI Engineer
            </p>

            <h1 className="font-black leading-[0.9] tracking-[-0.08em]">
              <span className="block text-7xl md:text-8xl lg:text-[110px]">
                ARIHANS
              </span>

              <span className="block text-7xl md:text-8xl lg:text-[110px]">
                KHOT
              </span>
            </h1>

            <h2 className="mt-10 max-w-lg text-4xl font-bold leading-tight">
              Engineering Digital
              <br />
              Experiences That
              <br />
              People Remember.
            </h2>

            <p className="mt-8 max-w-lg text-lg leading-8 text-neutral-600">
              I build AI-powered products and modern web applications focused on
              performance, beautiful UI, and real-world impact.
            </p>

            <div className="mt-10 flex gap-4">
              <Button href="#projects">Explore Work</Button>

              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-full border border-neutral-300 px-7 font-medium transition hover:bg-black hover:text-white"
              >
                Contact
              </a>
            </div>
          </div>
         </FadeUp>
          {/* RIGHT */}
          <FadeUp>
          <div className="flex justify-center">
            <div className="relative h-[580px] w-[430px] overflow-hidden rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.18)]">

              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-black to-neutral-800" />

              {/* Profile Image */}
              <Image
                src="/images/profile.png"
                alt="Arihans Khot"
                fill
                priority
                className="object-cover"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/30" />

              {/* Text */}
              <div className="absolute bottom-10 left-0 right-0 text-center text-white">
                <span className="text-sm uppercase tracking-[0.4em] text-neutral-300">
                  Available For
                </span>

                <h3 className="mt-4 text-4xl font-black">
                  Internships
                </h3>

                <p className="mt-4 leading-7 text-neutral-200">
                  Full Stack Development
                  <br />
                  Artificial Intelligence
                </p>
              </div>

            </div>
          </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}