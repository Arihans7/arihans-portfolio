"use client";

import { ArrowUpRight, FolderGit2 } from "lucide-react";
import FadeUp from "../animations/FadeUp";
import SpotlightCard from "../animations/SpotlightCard";
import TextReveal from "../animations/TextReveal";
import Magnetic from "../animations/Magnetic";
import PillLink from "../ui/PillLink";

interface MiniProject {
  title: string;
  type: string;
  description: string;
  tech: string[];
  github: string;
  /** Omit when there is no live demo. */
  live?: string;
}

const GITHUB_PROFILE = "https://github.com/Arihans7";

const projects: MiniProject[] = [
  {
    title: "ExamFlow",
    type: "Exam Management System",
    description:
      "Role-based exam timetable platform. Admins create and manage exams; students only see the timetable for their own year and section, enforced on the server.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Arihans7/exam-management-system",
    live: "https://exam-management-system-psi.vercel.app",
  },
  {
    title: "Deepfake Detection",
    type: "AI / Computer Vision Platform",
    description:
      "Detects deepfake videos and images with a fine-tuned MobileNetV2 model and MTCNN face extraction, then guides victims with evidence reports, platform reporting and legal steps.",
    tech: ["Python", "TensorFlow", "Flask", "React"],
    github: "https://github.com/Arihans7/deepfake-detection",
  },
  {
    title: "Expense Tracker",
    type: "Full Stack Web App",
    description:
      "Track daily spending with categories and a live summary, backed by a REST API and MongoDB with seed data for quick demos.",
    tech: ["React", "Express", "MongoDB", "REST API"],
    github: "https://github.com/Arihans7/expense-tracker",
  },
];

export default function MoreProjects() {
  return (
    <div className="mt-40">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-neutral-500">More Projects</p>
          <TextReveal
            as="h3"
            text="Other things I've built."
            stagger={0.05}
            className="text-4xl font-black tracking-[-0.04em] md:text-5xl"
          />
        </div>
        <FadeUp y={16}>
          <Magnetic>
            <PillLink href={GITHUB_PROFILE} external>
              All projects on GitHub
            </PillLink>
          </Magnetic>
        </FadeUp>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <FadeUp key={project.title} delay={i * 0.1} className="h-full">
            <SpotlightCard
              tilt={4}
              className="flex h-full flex-col rounded-3xl border border-neutral-200 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <span className="text-outline text-5xl font-black text-neutral-300 transition-colors duration-500 group-hover:text-neutral-900">
                  {String(i + 4).padStart(2, "0")}
                </span>
                <div className="flex gap-2">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-transform duration-500 hover:rotate-45"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 transition-colors duration-300 hover:border-black hover:bg-black hover:text-white"
                  >
                    <FolderGit2 size={18} />
                  </a>
                </div>
              </div>

              <h4 className="mt-6 text-2xl font-bold">{project.title}</h4>
              <p className="mt-1 text-sm text-neutral-500">{project.type}</p>
              <p className="mt-5 flex-1 leading-7 text-neutral-600">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-700">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4 border-t border-neutral-100 pt-5 text-sm font-semibold">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Live Demo
                  </a>
                )}
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-underline">
                  Source Code
                </a>
              </div>
            </SpotlightCard>
          </FadeUp>
        ))}
      </div>
    </div>
  );
}
