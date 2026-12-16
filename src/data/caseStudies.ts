import type { IconName } from "@/src/components/case-study/icons";

export interface FlowStep {
  icon: IconName;
  title: string;
  description: string;
}

export interface Metric {
  value: string;
  /** When set, the number counts up; otherwise `value` is shown as-is. */
  count?: { to: number; from?: number; pad?: number; prefix?: string; suffix?: string };
  label: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  heroImage: string;
  stack: string[];
  github: string;
  live?: string;
  problem: { eyebrow: string; title: string; description: string; image: string; imageAlt: string };
  solution: { title: string; description: string; items: { title: string; description: string }[] };
  features: {
    title: string;
    description: string;
    items: { title: string; desc: string; icon: IconName; large?: boolean; wide?: boolean }[];
  };
  architecture: { title: string; description: string; items: FlowStep[] };
  workflow: { title: string; description: string; items: FlowStep[] };
  metrics: { title: string; description: string; items: Metric[] };
  timeline: { title: string; description: string; items: { title: string; description: string }[] };
  roadmap: { title: string; description: string; items: string[] };
  cta: { eyebrow: string; title: string; description: string };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "manas",
    title: "MANAS",
    eyebrow: "AI Product Case Study",
    tagline:
      "An emotionally adaptive AI companion designed to support mental wellness through intelligent conversations, mood tracking, and personalized insights.",
    heroImage: "/images/manas.webp",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "FastAPI", "Gemini", "Hugging Face"],
    github: "https://github.com/Arihans7/-Pur-Manas",
    live: "https://pur-manas.vercel.app",
    problem: {
      eyebrow: "The Problem",
      title: "Mental health support isn't always available when people need it most.",
      description:
        "Millions of people experience stress, anxiety, burnout, and loneliness but hesitate to seek help because of accessibility, cost, or stigma. Most digital solutions provide static content rather than understanding how users actually feel.",
      image: "/images/problem.webp",
      imageAlt: "Person dealing with stress",
    },
    solution: {
      title: "An AI companion that understands emotions instead of simply answering questions.",
      description:
        "MANAS combines Artificial Intelligence, Natural Language Processing, and behavioral insights to create meaningful conversations that support emotional well-being.",
      items: [
        {
          title: "Emotion Aware AI",
          description:
            "Understands emotional tone and adapts conversations instead of giving generic responses.",
        },
        {
          title: "Mood Tracking",
          description: "Records emotional trends and provides meaningful insights over time.",
        },
        {
          title: "Personalized Guidance",
          description:
            "Offers recommendations based on previous conversations and emotional patterns.",
        },
      ],
    },
    features: {
      title: "Designed around people, powered by AI.",
      description:
        "Every feature in MANAS was created with one goal: making emotional support more accessible, intelligent, and meaningful.",
      items: [
        { title: "AI Conversations", desc: "Natural and emotionally aware conversations powered by AI.", icon: "MessageCircle", large: true },
        { title: "Mood Tracking", desc: "Track emotional patterns and daily wellness progress.", icon: "HeartPulse" },
        { title: "Daily Journal", desc: "Private journaling with intelligent reflections.", icon: "BookOpen" },
        { title: "Emotion Analysis", desc: "Detect emotional state using NLP techniques.", icon: "Brain", wide: true },
        { title: "Analytics Dashboard", desc: "Visual insights into emotional trends.", icon: "BarChart3" },
        { title: "Privacy First", desc: "Secure storage and user-first data protection.", icon: "ShieldCheck" },
      ],
    },
    architecture: {
      title: "Built with a scalable modular architecture.",
      description:
        "Every component has a dedicated responsibility, making MANAS scalable, maintainable and easy to extend.",
      items: [
        { icon: "User", title: "User", description: "Starts a conversation with MANAS." },
        { icon: "Monitor", title: "React + Vite Frontend", description: "13 pages built with React, Tailwind CSS and Framer Motion." },
        { icon: "Server", title: "Node.js + Express API", description: "JWT authentication and 11 REST modules for chat, mood, journal, wellness and analytics." },
        { icon: "BrainCircuit", title: "Python AI Service", description: "FastAPI service with a DistilRoBERTa emotion classifier and Google Gemini for responses." },
        { icon: "Database", title: "MongoDB", description: "Stores users, conversations, journals, moods and each user's emotional profile." },
        { icon: "LayoutDashboard", title: "Dashboard", description: "Displays analytics and emotional progress." },
      ],
    },
    workflow: {
      title: "How every conversation is processed.",
      description:
        "Every interaction follows a structured AI pipeline that understands emotion, preserves context, and generates meaningful responses.",
      items: [
        { icon: "User", title: "User", description: "Starts a conversation." },
        { icon: "MessageCircle", title: "Message", description: "User sends thoughts or feelings." },
        { icon: "BrainCircuit", title: "Emotion Analysis", description: "A Hugging Face transformer classifies the emotion behind each message." },
        { icon: "Database", title: "Context Memory", description: "Reads previous conversations and mood history." },
        { icon: "Bot", title: "AI Response", description: "Gemini generates a personalized, emotionally aware reply." },
        { icon: "BarChart3", title: "Mood Dashboard", description: "Updates emotional analytics." },
      ],
    },
    metrics: {
      title: "Key goals and technical objectives.",
      description:
        "These values represent the design goals and capabilities of the current MANAS prototype.",
      items: [
        { value: "6+", count: { to: 6, suffix: "+" }, label: "Core Features" },
        { value: "24/7", label: "AI Availability" },
        { value: "<2s", count: { to: 2, prefix: "<", suffix: "s" }, label: "Target Response Time" },
        { value: "100%", count: { to: 100, suffix: "%" }, label: "Responsive Design" },
      ],
    },
    timeline: {
      title: "From idea to intelligent product.",
      description: "The complete journey of building MANAS from research to deployment.",
      items: [
        { title: "Research", description: "Studied existing mental health platforms, AI assistants, and user pain points." },
        { title: "Planning", description: "Designed system architecture, user flows, database structure, and project roadmap." },
        { title: "UI / UX Design", description: "Created modern, accessible interfaces focused on clarity and ease of use." },
        { title: "Development", description: "Built frontend, backend APIs, authentication, and integrated the AI workflow." },
        { title: "Testing", description: "Validated functionality, optimized performance, and refined user experience." },
        { title: "Future Expansion", description: "Planning voice AI, multilingual support, therapist integration, and mobile apps." },
      ],
    },
    roadmap: {
      title: "Where MANAS is heading next.",
      description: "The long-term vision is to build a complete AI-powered mental wellness ecosystem.",
      items: [
        "Voice Conversations",
        "Emotion Recognition",
        "Personal AI Coach",
        "Therapist Dashboard",
        "Wearable Integration",
        "Multilingual Support",
      ],
    },
    cta: {
      eyebrow: "Final Thoughts",
      title: "MANAS is just the beginning.",
      description:
        "This project represents our vision of combining Artificial Intelligence with empathy to build technology that genuinely improves people's lives.",
    },
  },
  {
    slug: "sevapoint",
    title: "SevaPoint",
    eyebrow: "Full Stack Product Case Study",
    tagline:
      "A complete service management platform for a local digital service centre in Amravati: a public website, an installable customer app and a staff admin dashboard, connected in one system.",
    heroImage: "/images/sevapoint.webp",
    stack: ["React", "Vite", "Firebase Auth", "Cloud Firestore", "Three.js", "PWA", "Vercel"],
    github: "https://github.com/Arihans7/SevaPoint",
    live: "https://seva-point.vercel.app",
    problem: {
      eyebrow: "The Problem",
      title: "Everyday government paperwork still means repeated calls and shop visits.",
      description:
        "Customers of a neighbourhood cyber cafe kept visiting or calling just to ask which documents a form needs, what it costs, or where their application stands. Records lived in paper files and chat threads, and sensitive documents like Aadhaar and PAN cards were hard to keep organised and safe.",
      image: "/images/sevapoint-services.webp",
      imageAlt: "SevaPoint services directory",
    },
    solution: {
      title: "One connected system for the website, the customer and the counter.",
      description:
        "SevaPoint brings services, applications, uploaded documents and staff work into one place, with role-based access so every person sees only what they should.",
      items: [
        {
          title: "Public Service Catalogue",
          description:
            "66 services across 11 categories, each with charges, required documents and processing time, searchable from the home page.",
        },
        {
          title: "Customer Portal & App",
          description:
            "Customers apply online, upload documents once, reply to staff and track every request through a clear 5-step status bar.",
        },
        {
          title: "Admin Dashboard",
          description:
            "Staff manage applications, walk-in customers, enquiries, notices and services, with overdue alerts and a full audit log.",
        },
      ],
    },
    features: {
      title: "Built for real customers at a real counter.",
      description:
        "Most visitors arrive on a phone, so every feature was designed mobile-first, fast on cheap devices and safe with personal documents.",
      items: [
        { title: "Smart Service Catalogue", desc: "Search and category filters over 66 services. The catalogue is cached in the browser, cutting database reads per page from about 80 to under 10.", icon: "Search", large: true },
        { title: "Online Applications", desc: "Dynamic forms built by staff, document checklists and saved drafts.", icon: "ClipboardCheck" },
        { title: "Live Status Tracking", desc: "Submitted → Under review → Accepted → In progress → Completed, with in-app notifications.", icon: "ListChecks" },
        { title: "Secure Saved Documents", desc: "17 document types saved once and reused across applications. Uploads are verified by their real file signature, and every admin view is written to an audit log.", icon: "FolderLock", wide: true },
        { title: "Walk-in & Staff Desk", desc: "Role-based accounts for customers, staff and superadmins, with overdue alerts.", icon: "UserCog" },
        { title: "Installable PWA", desc: "Works like an app on phones, with an offline page, update banner and auto-logout.", icon: "Smartphone" },
      ],
    },
    architecture: {
      title: "A clean frontend with a replaceable backend layer.",
      description:
        "Only the services layer talks to Firebase, so the backend can be swapped later without touching the pages.",
      items: [
        { icon: "User", title: "Customer / Staff", description: "Opens the website, the customer app or the admin dashboard." },
        { icon: "Monitor", title: "React + Vite Frontend", description: "38 routes with React Router, lazy-loaded portals and a 3D Three.js hero on capable devices." },
        { icon: "Server", title: "Services Layer", description: "Every backend call (auth, catalogue, applications, documents, audit) goes through src/services." },
        { icon: "ShieldCheck", title: "Firebase Auth + Roles", description: "Customer, staff and superadmin roles, enforced on the server, not just hidden in the UI." },
        { icon: "Database", title: "Cloud Firestore", description: "Mumbai region data protected by 315 lines of tested security rules." },
        { icon: "LayoutDashboard", title: "Admin Dashboard", description: "Applications, customers, notices, enquiries, settings and the audit log." },
      ],
    },
    workflow: {
      title: "How every application moves from phone to counter.",
      description:
        "Each request follows the same clear path, so customers always know what happens next and staff never lose track.",
      items: [
        { icon: "Search", title: "Find a Service", description: "Customer searches and checks charges and required documents." },
        { icon: "ClipboardCheck", title: "Apply Online", description: "Fills the service form and gets a reference like SP-2026-000001." },
        { icon: "Upload", title: "Upload Documents", description: "Uses saved documents or uploads new ones, checked by file signature." },
        { icon: "UserCog", title: "Staff Review", description: "Staff review the request, or mark it Action required with a question." },
        { icon: "MessageCircle", title: "Status Updates", description: "Customer gets in-app notifications at every step." },
        { icon: "FileCheck2", title: "Completed", description: "Final documents are shared back to the customer to download." },
      ],
    },
    metrics: {
      title: "The platform in numbers.",
      description: "Measured from the codebase and the live deployment.",
      items: [
        { value: "66", count: { to: 66 }, label: "Services Listed" },
        { value: "38", count: { to: 38 }, label: "App Routes" },
        { value: "27", count: { to: 27 }, label: "Unit Test Suites" },
        { value: "100", count: { to: 100 }, label: "Lighthouse Accessibility" },
      ],
    },
    timeline: {
      title: "From requirements to a live product.",
      description: "SevaPoint was planned in releases so the business could start using early parts while later ones were built.",
      items: [
        { title: "Requirements & PRD", description: "Wrote a detailed PRD with user roles, permissions and a three-release delivery plan with the owner." },
        { title: "Public Website", description: "Service directory, notices, FAQ, policies, contact enquiries and business settings." },
        { title: "Firebase Backend", description: "Auth, Firestore, security rules, reference numbers, status history and audit logging." },
        { title: "Customer Portal & PWA", description: "Apply flow, saved documents, notifications and an installable mobile-first app." },
        { title: "Admin Dashboard", description: "Applications, walk-ins, customer search, form builder, overdue tracking and accounts." },
        { title: "Security & Launch", description: "Hardened rules, security headers, Lighthouse fixes and deployment on Vercel." },
      ],
    },
    roadmap: {
      title: "Where SevaPoint is heading next.",
      description: "The next releases focus on payments, communication and scale.",
      items: [
        "Cloud Document Storage",
        "Online UPI Payments",
        "SMS & WhatsApp Alerts",
        "Email OTP Signup",
        "Reports & Analytics",
        "Hindi & Marathi Support",
      ],
    },
    cta: {
      eyebrow: "Final Thoughts",
      title: "Bringing a local service centre online.",
      description:
        "SevaPoint shows how thoughtful full stack engineering can make everyday government paperwork simpler, faster and safer for an entire neighbourhood.",
    },
  },
  {
    slug: "anatomica",
    title: "Anatomica",
    eyebrow: "3D / Interactive Product Case Study",
    tagline:
      "An interactive 3D atlas of the human body for medical students: 1,658 named structures you can dissect layer by layer, search, isolate and quiz yourself on, right in the browser.",
    heroImage: "/images/anatomica.webp",
    stack: ["React", "TypeScript", "Vite", "Three.js", "React Three Fiber", "three-mesh-bvh", "Zustand", "Tailwind CSS"],
    github: "https://github.com/Arihans7/anatomica-3d",
    live: "https://anatomica-3d-lake.vercel.app",
    problem: {
      eyebrow: "The Problem",
      title: "Anatomy is three-dimensional, but most students learn it from flat pages.",
      description:
        "Textbook diagrams show one fixed angle, and cadaver labs are limited and expensive. Students struggle to picture how muscles, organs, vessels and bones sit on top of each other, and most free 3D viewers are either too slow for an ordinary laptop or too shallow to study from.",
      image: "/images/anatomica-detail.webp",
      imageAlt: "Anatomica organs layer framed on the thorax, showing the rib cage, heart, vessels and abdominal organs",
    },
    solution: {
      title: "A full anatomical model you can take apart in the browser.",
      description:
        "Anatomica turns the open BodyParts3D dataset into a fast, study-focused atlas: no install, no plugins, and every structure is named, searchable and explained.",
      items: [
        {
          title: "Layer-by-Layer Dissection",
          description:
            "Peel the body back from surface to muscles, organs, vessels and nerves, down to the bones.",
        },
        {
          title: "Learn Every Structure",
          description:
            "Click or search any of 1,658 structures to see its tissue, region, side, FMA ID, teaching notes and nearby structures.",
        },
        {
          title: "Test Yourself",
          description:
            "An Identify quiz highlights a structure in x-ray view and asks you to pick its name from four nearby options.",
        },
      ],
    },
    features: {
      title: "Built for studying, not just for looking.",
      description:
        "Every control maps to how students actually revise: isolate a structure, see it in context, then test recall.",
      items: [
        { title: "Interactive 3D Body", desc: "2,217 meshes across 1,658 named structures. Rotate, zoom toward the cursor and pan, with precise hover and click picking on every structure.", icon: "Box", large: true },
        { title: "Dissect Layers", desc: "Surface → muscles → organs → vessels & nerves → bones.", icon: "Layers" },
        { title: "Instant Search", desc: "Find any structure by name. Press / from anywhere.", icon: "Search" },
        { title: "Isolate, Focus & Hide", desc: "X-ray everything except the selected structure (I), frame it (F) or hide it (H), so a single nerve or vessel is easy to follow.", icon: "Focus", wide: true },
        { title: "10 Body Systems", desc: "Toggle any system, or show one system only.", icon: "ListChecks" },
        { title: "Identify Quiz", desc: "Multiple-choice recall practice using structures from the same system.", icon: "GraduationCap" },
      ],
    },
    architecture: {
      title: "An offline asset pipeline feeding a lean WebGL renderer.",
      description:
        "The heavy work happens once at build time, so the browser only loads one compressed model and draws it in a handful of calls.",
      items: [
        { icon: "Database", title: "BodyParts3D Dataset", description: "Raw OBJ meshes for every structure, from The Database Center for Life Science." },
        { icon: "Server", title: "Build Script", description: "Classifies each structure by system, tissue and region, then simplifies it with meshoptimizer." },
        { icon: "Upload", title: "Compressed GLB", description: "One meshopt-compressed glTF of about 16 MB, plus a structures.json index." },
        { icon: "Monitor", title: "React Three Fiber", description: "A React 19 + TypeScript scene with Drei controls, post-processing and Zustand state." },
        { icon: "Zap", title: "Batched Rendering", description: "Each tissue type is one THREE.BatchedMesh, so the whole body is about 15 draw calls." },
        { icon: "MousePointerClick", title: "BVH Picking Layer", description: "Hidden per-structure meshes with three-mesh-bvh give exact hover and click." },
      ],
    },
    workflow: {
      title: "How a study session flows.",
      description: "From the first click to testing yourself, in six steps.",
      items: [
        { icon: "Layers", title: "Choose a Layer", description: "Start at the surface and dissect down to the level you are studying." },
        { icon: "ListChecks", title: "Filter Systems", description: "Show only the systems you need, such as the nervous system or skeleton." },
        { icon: "Search", title: "Find a Structure", description: "Click it in 3D or search for it by name." },
        { icon: "BookOpen", title: "Read the Details", description: "Tissue, region, side, FMA ID, teaching notes and neighbours." },
        { icon: "Focus", title: "Isolate It", description: "X-ray the rest of the body to see its exact shape and position." },
        { icon: "GraduationCap", title: "Quiz Yourself", description: "Switch to Identify mode and check what you remember." },
      ],
    },
    metrics: {
      title: "The project in numbers.",
      description: "Measured from the codebase and the build pipeline.",
      items: [
        { value: "1,658", count: { to: 1658 }, label: "Named Structures" },
        { value: "2,217", count: { to: 2217 }, label: "3D Meshes" },
        { value: "~15", count: { to: 15, prefix: "~" }, label: "Draw Calls (vs 2,200)" },
        { value: "10", count: { to: 10 }, label: "Body Systems" },
      ],
    },
    timeline: {
      title: "From raw meshes to a study tool.",
      description: "How Anatomica went from a dataset to a fast, usable atlas.",
      items: [
        { title: "Dataset Research", description: "Chose BodyParts3D for its open licence and FMA-linked structure names." },
        { title: "Asset Pipeline", description: "Wrote a Node build script to classify, simplify (6.4M → 1.7M triangles) and compress every structure into one GLB." },
        { title: "3D Viewer", description: "Built the React Three Fiber scene, camera controls, standard views and region framing." },
        { title: "Performance", description: "Moved to batched meshes and a BVH picking layer, and made ambient occlusion switch off on slower GPUs." },
        { title: "Study Features", description: "Added dissect layers, system toggles, search, structure details, isolate mode and labels." },
        { title: "Quiz & Launch", description: "Added the Identify quiz, keyboard shortcuts and attribution, then deployed on Vercel." },
      ],
    },
    roadmap: {
      title: "Where Anatomica is heading next.",
      description: "Deeper study tools and wider access.",
      items: [
        "Guided Lessons",
        "Spaced-Repetition Quizzes",
        "Cross-Section Views",
        "Mobile & Tablet Controls",
        "Clinical Case Mode",
        "Multilingual Labels",
      ],
    },
    cta: {
      eyebrow: "Final Thoughts",
      title: "Making anatomy easier to see.",
      description:
        "Anatomica shows how careful 3D engineering can turn a huge scientific dataset into a fast, free tool that helps students understand the human body.",
    },
  },
  {
    slug: "deepfake-detection",
    title: "Deepfake Detection",
    eyebrow: "AI / Computer Vision Case Study",
    tagline:
      "An AI platform that detects deepfake videos and images with a fine-tuned MobileNetV2 model, then guides victims through what to do next: evidence, reporting and legal help.",
    heroImage: "/images/deepfake.webp",
    stack: ["Python", "TensorFlow", "MobileNetV2", "MTCNN", "OpenCV", "Flask", "React"],
    github: "https://github.com/Arihans7/deepfake-detection",
    problem: {
      eyebrow: "The Problem",
      title: "Deepfakes spread faster than people can verify or respond to them.",
      description:
        "AI-generated videos and images are used for fraud, harassment and misinformation. Most detection tools stop at a yes-or-no answer, leaving victims unsure how to preserve evidence, where to report, or what their legal options are.",
      image: "/images/deepfake-detection.webp",
      imageAlt: "Deepfake detection upload screen",
    },
    solution: {
      title: "Detection first, then a clear path to action.",
      description:
        "The platform pairs a computer-vision model with human-centred guidance, so every result comes with next steps a real person can follow.",
      items: [
        {
          title: "AI Detection",
          description:
            "MTCNN finds faces frame by frame and a fine-tuned MobileNetV2 classifies them as REAL, FAKE or UNSURE with a confidence score.",
        },
        {
          title: "Evidence & Integrity",
          description:
            "Every upload gets a SHA-256 hash in the browser, and a downloadable evidence report captures file details and results.",
        },
        {
          title: "Response Guidance",
          description:
            "Step-by-step actions, a risk questionnaire, platform reporting guides and jurisdiction-specific legal channels.",
        },
      ],
    },
    features: {
      title: "Built to help people, not just to classify.",
      description:
        "Designed around an Industry 5.0, human-centric approach: transparent AI with practical support after the result.",
      items: [
        { title: "Video & Image Detection", desc: "Upload MP4, AVI or MOV videos up to 100 MB, or images. Faces are sampled every 10th frame and scored by the model.", icon: "ScanFace", large: true },
        { title: "Confidence Scoring", desc: "Results show REAL, FAKE or UNSURE with how confident the model is.", icon: "Gauge" },
        { title: "Evidence Report", desc: "File details, SHA-256 hash and the analysis, ready for authorities or legal teams.", icon: "FileCheck2" },
        { title: "Country-Aware Legal Guidance", desc: "Reporting guidance for India, the US, the UK, the EU and Australia (plus general guidance elsewhere), with official cybercrime portals and the evidence authorities need.", icon: "Scale", wide: true },
        { title: "Platform Reporting", desc: "How to report on WhatsApp, Instagram, Facebook, YouTube, LinkedIn and X.", icon: "Flag" },
        { title: "Organization Mode", desc: "An 8-point incident response checklist for IT, legal, PR and compliance teams.", icon: "Building2" },
      ],
    },
    architecture: {
      title: "A computer-vision pipeline behind a simple web app.",
      description:
        "A React frontend talks to Python Flask APIs that run the TensorFlow model, keeping heavy ML work on the server.",
      items: [
        { icon: "User", title: "User", description: "Uploads a suspicious video or image." },
        { icon: "Monitor", title: "React Frontend", description: "Upload flow, results, awareness pages and guidance, with the SHA-256 hash computed in the browser." },
        { icon: "Server", title: "Flask API", description: "Endpoints for video and image prediction, batch and base64 input, health and model info." },
        { icon: "ScanFace", title: "MTCNN + OpenCV", description: "Reads the video, samples frames and crops the detected faces." },
        { icon: "BrainCircuit", title: "MobileNetV2 Classifier", description: "Transfer-learned TensorFlow model with a dense head, trained with early stopping." },
        { icon: "FileCheck2", title: "Result & Report", description: "Verdict, confidence and an evidence report returned to the user." },
      ],
    },
    workflow: {
      title: "From upload to action in six steps.",
      description: "Every analysis follows the same transparent pipeline.",
      items: [
        { icon: "Upload", title: "Upload Media", description: "User uploads a video or image; the file is hashed with SHA-256." },
        { icon: "ScanFace", title: "Face Extraction", description: "MTCNN detects faces in every 10th frame." },
        { icon: "BrainCircuit", title: "Model Prediction", description: "MobileNetV2 scores each face crop." },
        { icon: "Gauge", title: "Verdict", description: "Scores are combined into REAL, FAKE or UNSURE with confidence." },
        { icon: "ShieldCheck", title: "Guidance", description: "Next steps, risk assessment and reporting options for that result." },
        { icon: "FileCheck2", title: "Evidence Report", description: "User downloads a report for platforms, police or legal teams." },
      ],
    },
    metrics: {
      title: "The project in numbers.",
      description: "Measured from the codebase.",
      items: [
        { value: "5", count: { to: 5 }, label: "Countries with Legal Guidance" },
        { value: "6", count: { to: 6 }, label: "Platform Reporting Guides" },
        { value: "100MB", count: { to: 100, suffix: "MB" }, label: "Max Video Upload" },
        { value: "8", count: { to: 8 }, label: "Step Org Response Checklist" },
      ],
    },
    timeline: {
      title: "From dataset to response platform.",
      description: "How the project grew from a model into a complete tool.",
      items: [
        { title: "Data & Face Extraction", description: "Built preprocessing scripts to extract and crop faces from videos with MTCNN and OpenCV." },
        { title: "Model Training", description: "Trained and fine-tuned a MobileNetV2 transfer-learning model with TensorFlow, with early stopping on validation accuracy." },
        { title: "Image Model", description: "Added a separate image pipeline for detecting manipulated photos." },
        { title: "Flask APIs", description: "Exposed video, image, batch and base64 prediction endpoints." },
        { title: "React Platform", description: "Built the upload flow, results, awareness pages and guidance sections." },
        { title: "Response & Legal Layer", description: "Added evidence hashing, reports, platform reporting, legal guidance and organization mode." },
      ],
    },
    roadmap: {
      title: "Where the platform is heading next.",
      description: "Making detection more accurate and more accessible.",
      items: [
        "Audio Deepfake Detection",
        "Larger Training Datasets",
        "Browser Extension",
        "Explainable Heatmaps",
        "Public Cloud Deployment",
        "Multilingual Guidance",
      ],
    },
    cta: {
      eyebrow: "Final Thoughts",
      title: "Making AI safer for everyone.",
      description:
        "This project combines computer vision with empathy, turning a technical detection result into practical help for the people affected by deepfakes.",
    },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
