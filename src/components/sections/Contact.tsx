"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import Container from "../ui/Container";
import FadeUp from "../animations/FadeUp";
import TextReveal from "../animations/TextReveal";
import Magnetic from "../animations/Magnetic";
import PillLink from "../ui/PillLink";
import CopyEmail from "../ui/CopyEmail";
import { EASE } from "@/src/lib/motion";

const EMAIL = "arihanskhot7@gmail.com";

const links = [
  { label: "Email Me", href: `mailto:${EMAIL}` },
  { label: "GitHub", href: "https://github.com/Arihans7" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arihans-khot-b786132a3" },
];

export default function Contact() {
  const mx = useMotionValue(600);
  const my = useMotionValue(200);
  const x = useSpring(mx, { stiffness: 60, damping: 20 });
  const y = useSpring(my, { stiffness: 60, damping: 20 });
  const orb = useMotionTemplate`radial-gradient(500px circle at ${x}px ${y}px, rgba(255,255,255,0.14), transparent 65%)`;

  return (
    <section id="contact" className="py-32">
      <Container>
        <FadeUp>
          <div
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set(e.clientX - r.left);
              my.set(e.clientY - r.top);
            }}
            className="relative overflow-hidden rounded-3xl bg-[#0b0b0b] px-8 py-20 text-white md:px-16 md:py-28"
          >
            <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: orb }} />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_70%)]"
            />

            <div className="relative">
              <div className="flex items-center gap-4">
                <motion.span
                  className="h-px w-12 origin-left bg-neutral-500"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: EASE }}
                />
                <p className="text-sm uppercase tracking-[0.35em] text-neutral-400">Contact</p>
              </div>

              <TextReveal
                as="h2"
                text={"Let's Build Something\nAmazing Together."}
                stagger={0.06}
                className="mt-6 max-w-4xl text-5xl font-black leading-[1.05] tracking-[-0.04em] md:text-7xl"
              />

              <FadeUp delay={0.3}>
                <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-300">
                  I&apos;m currently looking for internships, freelance opportunities,
                  and exciting AI or Full Stack projects. Feel free to reach out if
                  you&apos;d like to collaborate.
                </p>
              </FadeUp>

              <div className="mt-12 flex flex-wrap gap-4">
                {links.map((link, i) => (
                  <FadeUp key={link.label} delay={0.4 + i * 0.1} y={20}>
                    <Magnetic>
                      <PillLink
                        href={link.href}
                        external={!link.href.startsWith("mailto:")}
                        dark
                        className="px-8 py-4 text-base"
                      >
                        {link.label}
                      </PillLink>
                    </Magnetic>
                  </FadeUp>
                ))}
                <FadeUp delay={0.7} y={20}>
                  <Magnetic>
                    <CopyEmail email={EMAIL} />
                  </Magnetic>
                </FadeUp>
              </div>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
