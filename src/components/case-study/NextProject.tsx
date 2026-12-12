"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import TextReveal from "../animations/TextReveal";
import { EASE } from "@/src/lib/motion";
import type { CaseStudy } from "@/src/data/caseStudies";

export default function NextProject({ study }: { study: CaseStudy }) {
  return (
    <section className="px-6 pb-24 md:px-10 lg:px-16">
      <Link
        href={`/projects/${study.slug}`}
        data-cursor="Open"
        className="group relative mx-auto block max-w-7xl overflow-hidden rounded-[32px] bg-black text-white"
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
        >
          <Image
            src={study.heroImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30 transition-all duration-[1.2s] group-hover:scale-105 group-hover:opacity-50"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        <div className="relative flex flex-col gap-10 px-8 py-20 md:flex-row md:items-end md:justify-between md:px-16 md:py-28">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-neutral-400">Next Project</p>
            <TextReveal
              as="h2"
              text={study.title.toUpperCase()}
              by="char"
              stagger={0.05}
              className="mt-6 text-6xl font-black leading-none tracking-[-0.05em] md:text-8xl"
            />
          </div>
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight size={32} />
          </span>
        </div>
      </Link>
    </section>
  );
}
