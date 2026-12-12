"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, Trophy, Users, Code2, Brain } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";
import { EASE } from "@/src/lib/motion";

const achievements = [
  {
    date: "Mar 2026",
    title: "Technical Lead",
    event: "State-Level Coding Competition",
    icon: Code2,
  },
  {
    date: "Apr 2025",
    title: "Coordinator",
    event: "National-Level Hackathon",
    icon: Users,
  },
  {
    date: "Feb 2025",
    title: "Technical Lead",
    event: "State-Level Technical Quiz Competition",
    icon: Brain,
  },
  {
    date: "Hackathon",
    title: "Participant",
    event: "National-Level Hackathon, P. R. Pote College of Engineering & Management, Amravati",
    icon: Trophy,
  },
];

const certifications = [
  { name: "Java Full Stack", issuer: "Wipro", featured: true },
  { name: "Python Essentials", issuer: "Cisco Networking Academy" },
  { name: "Data Science", issuer: "Cisco Networking Academy" },
  { name: "Big Data Fundamentals", issuer: "IBM" },
  { name: "Customer Review Analytics", issuer: "Cisco Networking Academy" },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-32">
      <Container>
        <SectionHeading
          subtitle="Achievements"
          title="Leading, organising and always learning."
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          {/* Leadership & events */}
          <div className="min-w-0">
            <FadeUp>
              <p className="flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-neutral-500">
                <Trophy size={16} /> Leadership & Events
              </p>
            </FadeUp>

            <ul className="mt-8 border-t border-neutral-200">
              {achievements.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.event}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                    className="group relative isolate flex items-start gap-4 overflow-hidden sm:gap-6 border-b border-neutral-200 py-8"
                  >
                    {/* hover fill */}
                    <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
                    <span className="ml-0 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-neutral-300 transition-all duration-500 group-hover:ml-4 group-hover:border-white/30 group-hover:text-white">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0 flex-1 pr-4 transition-colors duration-500 group-hover:text-white">
                      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-400 transition-colors duration-500 group-hover:text-neutral-300 sm:hidden">
                        {item.date}
                      </p>
                      <h3 className="text-2xl font-bold">{item.title}</h3>
                      <p className="mt-1 leading-7 text-neutral-500 transition-colors duration-500 group-hover:text-neutral-300">
                        {item.event}
                      </p>
                    </div>
                    <span className="hidden shrink-0 pr-4 pt-1 text-sm uppercase sm:block tracking-[0.2em] text-neutral-400 transition-colors duration-500 group-hover:text-neutral-300">
                      {item.date}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Certifications */}
          <div className="min-w-0">
            <FadeUp>
              <p className="flex items-center gap-3 text-sm uppercase tracking-[0.35em] text-neutral-500">
                <Award size={16} /> Certifications
              </p>
            </FadeUp>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {certifications.map((cert, i) => (
                <FadeUp
                  key={cert.name}
                  delay={i * 0.08}
                  className={cert.featured ? "sm:col-span-2" : ""}
                >
                  <SpotlightCard
                    dark={cert.featured}
                    tilt={4}
                    className={`h-full rounded-3xl border p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${
                      cert.featured
                        ? "border-neutral-800 bg-black text-white"
                        : "border-neutral-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <BadgeCheck
                        size={26}
                        className={cert.featured ? "text-emerald-400" : "text-neutral-900"}
                      />
                      {cert.featured && (
                        <span className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-neutral-300">
                          Latest
                        </span>
                      )}
                    </div>
                    <h3 className={`mt-6 font-bold ${cert.featured ? "text-3xl" : "text-xl"}`}>
                      {cert.name}
                    </h3>
                    <p className={`mt-2 ${cert.featured ? "text-neutral-400" : "text-neutral-500"}`}>
                      {cert.issuer}
                    </p>
                  </SpotlightCard>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
