import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard, { type Project } from "./ProjectCard";
import MoreProjects from "./MoreProjects";

const projects: Project[] = [
  {
    title: "MANAS",
    year: "2026",
    type: "AI Mental Health Companion (Case Study)",
    image: "/images/manas.webp",
    description:
      "An AI-powered emotional wellness platform designed to provide personalized conversations, mood tracking, and intelligent mental health support.",
    tech: ["React", "Node.js", "FastAPI", "Gemini"],
    github: "https://github.com/Arihans7/-Pur-Manas",
    live: "https://pur-manas.vercel.app",
    caseStudy: "/projects/manas",
    featured: true,
  },
  {
    title: "SevaPoint",
    year: "2026",
    type: "Digital Service Centre Platform (Case Study)",
    image: "/images/sevapoint.webp",
    description:
      "A full stack service management platform for a local digital service centre: a public website for 66+ government and digital services, an installable customer app to apply and track requests, and a staff admin dashboard.",
    tech: ["React", "Firebase", "Three.js", "PWA"],
    github: "https://github.com/Arihans7/SevaPoint",
    live: "https://seva-point.vercel.app",
    caseStudy: "/projects/sevapoint",
    featured: false,
    imagePosition: "object-left-top",
  },
  {
    title: "Deepfake Detection",
    year: "2026",
    type: "AI / Computer Vision Platform (Case Study)",
    image: "/images/deepfake.webp",
    description:
      "Detects deepfake videos and images with a fine-tuned MobileNetV2 model and MTCNN face extraction, then guides victims with evidence reports, platform reporting and country-specific legal steps.",
    tech: ["Python", "TensorFlow", "Flask", "React"],
    github: "https://github.com/Arihans7/deepfake-detection",
    caseStudy: "/projects/deepfake-detection",
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32">
      <Container>
        <SectionHeading subtitle="Featured Work" title="Selected Projects" />

        <div className="mt-24 space-y-40">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <MoreProjects />
      </Container>
    </section>
  );
}
