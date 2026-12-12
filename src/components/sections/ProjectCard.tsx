"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import TextReveal from "../animations/TextReveal";
import PillLink from "../ui/PillLink";
import { EASE } from "@/src/lib/motion";

export interface Project {
  title: string;
  year: string;
  type: string;
  image: string;
  description: string;
  tech: string[];
  github: string;
  /** Omit when there is no live demo: the Live Demo button is then hidden. */
  live?: string;
  caseStudy: string | null;
  featured: boolean;
  /** object-position for the cover image, e.g. "object-left-top" for UI screenshots. */
  imagePosition?: string;
}

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(imageRef, { once: true, amount: 0.25 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const numberY = useTransform(scrollYProgress, [0, 1], ["40%", "-40%"]);

  const flipped = index % 2 === 1;
  const href = project.caseStudy ?? project.live ?? project.github;
  const external = !project.caseStudy;

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <article ref={ref} className="group relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      {/* IMAGE */}
      <div ref={imageRef} className={flipped ? "lg:order-2" : ""}>
        <motion.div
          className="relative overflow-hidden rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]"
          initial={{ clipPath: "inset(15% 12% 15% 12% round 48px)" }}
          animate={inView ? { clipPath: "inset(0% 0% 0% 0% round 24px)" } : undefined}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
        >
          {project.featured && (
            <motion.div
              className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-full bg-black/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur"
              initial={{ opacity: 0, y: -10 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Featured
            </motion.div>
          )}

          <Link
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            data-cursor={project.caseStudy ? "Read" : "Visit"}
            aria-label={`Open ${project.title}`}
            className="block"
          >
            <div className="relative h-[320px] overflow-hidden md:h-[460px]">
              <motion.div className="absolute inset-[-12%]" style={{ y: imgY }}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className={`object-cover ${project.imagePosition ?? "object-center"} transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                />
              </motion.div>
              <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10" />
            </div>
          </Link>
        </motion.div>
      </div>

      {/* TEXT */}
      <div className="relative isolate">
        <motion.span
          aria-hidden
          style={{ y: numberY }}
          className="text-outline pointer-events-none absolute -top-24 right-0 -z-10 select-none text-[160px] font-black leading-none text-neutral-300 lg:-top-32"
        >
          {String(index + 1).padStart(2, "0")}
        </motion.span>

        <motion.p {...item(0)} className="text-sm uppercase tracking-[0.35em] text-neutral-500">
          {project.year}
        </motion.p>

        <TextReveal
          as="h3"
          text={project.title}
          by="char"
          stagger={0.03}
          className="mt-4 text-5xl font-black tracking-[-0.04em] md:text-6xl"
        />

        <motion.p {...item(0.1)} className="mt-4 text-xl text-neutral-500">
          {project.type}
        </motion.p>

        <motion.p {...item(0.2)} className="mt-8 max-w-lg leading-8 text-neutral-600">
          {project.description}
        </motion.p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.tech.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.3 + i * 0.07 }}
              className="rounded-full bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors duration-300 hover:bg-black hover:text-white"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <motion.div {...item(0.45)} className="mt-8 flex flex-wrap gap-4">
          {project.caseStudy && <PillLink href={project.caseStudy}>Case Study</PillLink>}
          {project.live && (
            <PillLink href={project.live} external>
              Live Demo
            </PillLink>
          )}
          <PillLink href={project.github} external>
            GitHub
          </PillLink>
        </motion.div>
      </div>
    </article>
  );
}
