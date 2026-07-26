import Container from "../ui/Container";
import Button from "../ui/Button";
import FadeUp from "../animations/FadeUp";
export default function Contact() {
  return (
    <section id="contact" className="py-32">
      <Container>
<FadeUp>
        <div className="overflow-hidden rounded-3xl bg-black px-8 py-20 text-white md:px-16">

          <p className="text-sm uppercase tracking-[0.35em] text-neutral-400">
            Contact
          </p>

          <h2 className="mt-6 max-w-3xl text-5xl font-black leading-tight md:text-6xl">
            Let's Build Something
            <br />
            Amazing Together.
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-300">
            I'm currently looking for internships, freelance opportunities,
            and exciting AI or Full Stack projects. Feel free to reach out if
            you'd like to collaborate.
          </p>

          <div className="mt-12 flex flex-wrap gap-4">

            <a
             href="mailto:arihanskhot7@email.com"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:border-white"
>            Email Me
           </a>

            <a
              href="https://github.com/Arihans7"
              target="_blank"
              rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:border-white"
>              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/arihans-khot-b786132a3"
              target="_blank"
              rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:border-white"
>              LinkedIn
            </a>

          </div>

        </div>
</FadeUp>
      </Container>
    </section>
  );
}