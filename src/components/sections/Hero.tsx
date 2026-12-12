"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import TextReveal from "../animations/TextReveal";
import Magnetic from "../animations/Magnetic";
import { useIntro } from "../animations/IntroProvider";
import { EASE } from "@/src/lib/motion";

export default function Hero() {
  const { done } = useIntro();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // 3D tilt + glare on the portrait card
  const spring = { stiffness: 150, damping: 18 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(600px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22), transparent 55%)`;

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(8px)" },
    animate: done ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined,
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32"
    >
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -left-40 top-20 h-[480px] w-[480px] animate-blob rounded-full bg-neutral-300/60 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 h-[420px] w-[420px] animate-blob rounded-full bg-stone-300/70 blur-[120px] [animation-delay:-6s]" />
      </div>

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}
          <motion.div style={{ y: textY, opacity: fade }}>
            <div className="mb-8 flex items-center gap-4">
              <motion.span
                className="h-px w-12 origin-left bg-neutral-400"
                initial={{ scaleX: 0 }}
                animate={done ? { scaleX: 1 } : undefined}
                transition={{ duration: 1, ease: EASE, delay: 0.1 }}
              />
              <motion.p
                {...fadeIn(0.2)}
                className="text-[11px] uppercase tracking-[0.25em] text-neutral-500 sm:text-xs sm:tracking-[0.4em]"
              >
                Full Stack Developer • AI Engineer
              </motion.p>
            </div>

            <h1 className="font-black leading-[0.88] tracking-[-0.08em]">
              <TextReveal
                text="ARIHANS"
                by="char"
                start={done}
                delay={0.15}
                stagger={0.05}
                duration={1.1}
                className="block text-7xl md:text-8xl lg:text-[110px]"
              />
              <TextReveal
                text="KHOT"
                by="char"
                start={done}
                delay={0.45}
                stagger={0.05}
                duration={1.1}
                className="block text-7xl md:text-8xl lg:text-[110px]"
              />
            </h1>

            <TextReveal
              as="h2"
              text={"Engineering Digital\nExperiences That\nPeople Remember."}
              start={done}
              delay={0.7}
              stagger={0.05}
              className="mt-10 max-w-lg text-4xl font-bold leading-tight"
            />

            <motion.p
              {...fadeIn(1.05)}
              className="mt-8 max-w-lg text-lg leading-8 text-neutral-600"
            >
              I build AI-powered products and modern web applications focused on
              performance, beautiful UI, and real-world impact.
            </motion.p>

            <motion.div {...fadeIn(1.2)} className="mt-10 flex flex-wrap gap-4">
              <Magnetic>
                <Button href="#projects">Explore Work</Button>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="group relative inline-flex h-12 items-center overflow-hidden rounded-full border border-neutral-300 px-7 font-medium transition-colors duration-500 hover:border-black hover:text-white"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                  <span className="relative">Contact</span>
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* RIGHT */}
          <motion.div style={{ y: cardY }} className="relative flex justify-center">
            {/* Rotating badge */}
            <motion.a
              href="#projects"
              aria-label="Scroll to projects"
              className="absolute -left-4 bottom-16 z-20 hidden h-32 w-32 items-center justify-center rounded-full bg-[#f7f6f3] shadow-xl lg:flex xl:-left-10"
              initial={{ scale: 0, rotate: -90 }}
              animate={done ? { scale: 1, rotate: 0 } : undefined}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: 1.5 }}
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
                <defs>
                  <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                </defs>
                <text className="fill-neutral-800 text-[8.5px] font-semibold uppercase">
                  <textPath href="#badge-circle" textLength="230" lengthAdjust="spacing">
                    Scroll to explore • Scroll to explore •
                  </textPath>
                </text>
              </svg>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                <ArrowDown size={18} />
              </span>
            </motion.a>

            <motion.div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                rotateY.set((px - 0.5) * 12);
                rotateX.set(-(py - 0.5) * 12);
                glareX.set(px * 100);
                glareY.set(py * 100);
              }}
              onMouseLeave={() => {
                rotateX.set(0);
                rotateY.set(0);
              }}
              style={{ rotateX, rotateY, transformPerspective: 1100 }}
              className="relative w-full max-w-[430px]"
            >
              {/* Clip-path reveal */}
              <motion.div
                data-cursor="Hello!"
                className="relative flex h-[540px] flex-col overflow-hidden rounded-3xl bg-black shadow-[0_40px_100px_rgba(0,0,0,0.18)] md:h-[580px]"
                initial={{ clipPath: "inset(100% 0% 0% 0% round 24px)" }}
                animate={done ? { clipPath: "inset(0% 0% 0% 0% round 24px)" } : undefined}
                transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
              >
                {/* Photo */}
                <div className="relative flex-1 overflow-hidden bg-gradient-to-br from-neutral-900 via-black to-neutral-800">
                  <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 1.4 }}
                    animate={done ? { scale: 1 } : undefined}
                    transition={{ duration: 1.8, ease: EASE, delay: 0.35 }}
                  >
                    <Image
                      src="/images/profile.webp"
                      alt="Arihans Khot"
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 430px"
                      className="object-cover object-top"
                    />
                  </motion.div>
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
                  <motion.div
                    className="pointer-events-none absolute inset-0 mix-blend-overlay"
                    style={{ background: glare }}
                  />
                </div>

                {/* Info strip, kept off the photo */}
                <div className="relative bg-black px-7 pb-7 pt-5 text-white">
                  <motion.span
                    {...fadeIn(1.4)}
                    className="flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-neutral-400"
                  >
                    <span className="h-px w-6 bg-neutral-500" />
                    Available For
                  </motion.span>

                  <TextReveal
                    as="h3"
                    text="All Roles in Software Engineering"
                    start={done}
                    delay={1.5}
                    stagger={0.05}
                    className="mt-3 text-2xl font-black leading-tight tracking-[-0.02em] md:text-[28px]"
                  />

                  <motion.p {...fadeIn(1.8)} className="mt-2 text-sm text-neutral-400">
                    Full Stack Development · Artificial Intelligence
                  </motion.p>
                </div>
              </motion.div>

              {/* Floating availability chip */}
              <motion.div
                className="absolute -right-3 top-8 z-10 md:-right-8"
                initial={{ opacity: 0, x: 30 }}
                animate={done ? { opacity: 1, x: 0 } : undefined}
                transition={{ duration: 0.9, ease: EASE, delay: 1.7 }}
              >
                <div className="flex animate-float items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-sm font-semibold shadow-lg backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  Open to work
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        style={{ opacity: fade }}
      >
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={done ? { opacity: 1 } : undefined}
          transition={{ delay: 2, duration: 1 }}
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-500">Scroll</span>
          <span className="relative h-12 w-px overflow-hidden bg-neutral-300">
            <span className="absolute left-0 top-0 h-1/2 w-px animate-scroll-dot bg-black" />
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
