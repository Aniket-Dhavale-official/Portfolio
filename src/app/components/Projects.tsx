import { Github, FolderCode, ArrowUpRight, Play, ExternalLink, FileText } from "lucide-react";
import { SectionHeading } from "./About";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DepthSurface } from "./DepthSurface";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";
import ashajyotiImage from "../../imports/Ashajyoti_Project.png";
import hackathonManagementImage from "../../imports/Hackathon_Management_System.png";
import aiForBharatImage from "../../assets/postpilot-card.png";

interface Project {
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  description: string;
  tags: string[];
  challenge: string;
  solution: string;
  outcome: string;
  color?: string;
  github?: string;
  video?: string;
  prototype?: string;
  docs?: string;
  phaseDocs?: string;
  image?: string;
}

const projects: Project[] = [
  {
    title: "Ashajyoti",
    subtitle: "Healthcare System for Rural India",
    badge: "🏆 SIH 2025 Winner",
    badgeColor: "#f59e0b",
    description:
      "An offline-first, role-based digital healthcare platform built for rural ASHA worker–PHC workflows. Enables telemedicine, AI symptom triage, multilingual support, and real-time data sync even in low-connectivity environments.",
    tags: ["Android", "Kotlin", "SQLite", "WebRTC", "REST API", "AI Triage", "Java"],
    challenge:
      "Rural ASHA workers had no digital tool to manage patient records, communicate with PHCs, or triage symptoms — all with unreliable internet.",
    solution:
      "Designed an offline-first architecture with SQLite local storage, background sync via REST APIs, WebRTC telemedicine, and an AI-powered symptom triage module with multilingual UI.",
    outcome: "Won Smart India Hackathon 2025 in the Software Category (PS25018). Led a team of six.",
    color: "#f59e0b",
    github: "https://github.com/Sukhayu-Healthcare",
    video: "https://youtu.be/6MIZS3_SSHU",
    prototype: "https://asha-jyoti-app.vercel.app/",
    image: ashajyotiImage,
  },
  {
    title: "PostPilot",
    subtitle: "AI-Powered Social Media Automation",
    badge: "AI for Bharat 2026",
    badgeColor: "#60a5fa",
    description: "A platform that generates social content, optimizes posting schedules, and automatically publishes to Instagram.",
    tags: ["Generative AI", "AWS", "DynamoDB", "EventBridge", "Instagram"],
    challenge: "Combine content generation, scheduling, and publishing in a single workflow.",
    solution: "Built a serverless workflow on AWS with DynamoDB and EventBridge to schedule and automatically publish Instagram posts.",
    outcome: "Built for AI for Bharat 2026, where the team was selected for the second round.",
    github: "https://github.com/Aniket-Dhavale-official/ai_for_bharat_prototype",
    image: aiForBharatImage,
  },
  {
    title: "Hackathon Management System",
    subtitle: "MERN Platform for HackHive (SHAIDS-2025)",
    badge: "🥇 HackHive Winner",
    badgeColor: "#a78bfa",
    description:
      "A full-stack MERN web platform that streamlines end-to-end hackathon operations — participant registration, team formation, submission management, and email-based judging workflows.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "MERN", "Email API"],
    challenge:
      "Organizing a multi-track hackathon (SHAIDS-2025) required a custom platform that could manage hundreds of participants and enable fair, transparent judging.",
    solution:
      "Built a complete MERN stack application with role-based access (admin, participant, judge), automated email notifications, real-time submission tracking, and a judging dashboard.",
    outcome: "Won Hackhive Hackathon (SHAIDS 2025). Platform successfully used to run the event.",
    color: "#a78bfa",
    github: "https://github.com/Aniket-Dhavale-official/Hackathon-Management-System",
    video: "https://drive.google.com/file/d/1Y_wts0NlSiamhkMOUzm9eq6Kzf3IDmny/view?usp=sharing",
    image: hackathonManagementImage,
  },
  {
    title: "Chaotic Circuits",
    subtitle: "Sensor Helper — Educational Electronics & IoT Toolkit",
    badge: "⚡ Electronics & ML Suite",
    badgeColor: "#38bdf8",
    description:
      "An educational electronics toolkit for planning, building, and troubleshooting sensor-based circuits — combining the Intelligent Electronics Assistant (Flask, Gemini Vision & TF-IDF RAG), CircuitForge (SVG schematic & breadboard generator), and an IoT Project Recommender (Streamlit & XGBoost).",
    tags: ["Python", "Flask", "Streamlit", "SQLite", "XGBoost", "scikit-learn", "Gemini Vision", "TF-IDF RAG"],
    challenge:
      "Beginners building sensor-based IoT circuits struggle with component identification, voltage and polarity safety checks, pin allocation, and diagnosing circuit failures.",
    solution:
      "Built a three-app architecture: a Flask + SQLAlchemy assistant with Logistic Regression feasibility scoring, TF-IDF cosine-similarity local RAG, and Gemini Vision component scanning; CircuitForge for dependency resolution, pin validation, and SVG breadboard/schematic diagrams; and a Streamlit recommender powered by an XGBoost regressor trained on 28,512 balanced synthetic records.",
    outcome:
      "Delivers end-to-end circuit planning, beginner-friendly build steps, failure diagnosis, and downloadable JSON/SVG outputs verified with pytest and unittest suites.",
    color: "#38bdf8",
    docs: "https://drive.google.com/file/d/1IiPKzynea6ZOPXjeWqwQpJk1ytm43pMz/view?usp=sharing",
    phaseDocs: "https://docs.google.com/document/d/1rf3xkqB0a2KDRRmQyBRV69WO74wQOaPMdyuBiGtLZHI/edit?usp=sharing",
  },
  {
    title: "GrowKaro",
    subtitle: "Skill-Based Passive Income Platform",
    badge: "GITS Hackathon 2024",
    badgeColor: "#34d399",
    description:
      "A web platform connecting students and freelancers to internships, micro-gigs, and passive income opportunities based on their skill profiles.",
    tags: ["Web Development", "JavaScript", "Bootstrap", "MySQL"],
    challenge:
      "Students with valuable skills had no easy way to discover income opportunities matching their specific abilities.",
    solution:
      "Built a skill-tagging system that matches user profiles with curated internship listings, micro-task boards, and referral-based earning opportunities.",
    outcome: "Presented at GITS Hackathon 2024. Recognized for innovative approach to student employment.",
    color: "#34d399",
    github: "https://github.com/Aniket-Dhavale-official",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop&auto=format",
  },
  {
    title: "Airline Reservation System",
    subtitle: "Java Desktop Application",
    badge: "Academic Project 2023",
    badgeColor: "#60a5fa",
    description:
      "A standalone desktop application for managing airline bookings — flight search, seat selection, booking, and cancellation with persistent database storage.",
    tags: ["Java", "MySQL", "JDBC", "Swing UI", "OOP"],
    challenge:
      "Designing a reliable booking system with ACID-compliant transactions for concurrent seat reservations.",
    solution:
      "Used Java + MySQL with JDBC for database operations, implemented transaction management to prevent double-booking, and built an intuitive Swing-based UI.",
    outcome: "Demonstrated strong fundamentals in Java OOP, RDBMS design, and desktop application development.",
    color: "#60a5fa",
    github: "https://github.com/Aniket-Dhavale-official",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=450&fit=crop&auto=format",
  },
];

function CircuitBlueprintSvg() {
  return (
    <svg aria-hidden="true" viewBox="0 0 640 360" className="size-full bg-[#0b153d]" preserveAspectRatio="xMidYMid slice">
      {/* Subtle blueprint grid */}
      <path
        d="M0 60h640M0 120h640M0 180h640M0 240h640M0 300h640M80 0v360M160 0v360M240 0v360M320 0v360M400 0v360M480 0v360M560 0v360"
        stroke="#22356f"
        strokeWidth="1"
      />
      {/* PCB traces */}
      <g fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M168 135h54l18 20h26" strokeOpacity="0.8" />
        <path d="M168 205h48l24-25h26" strokeOpacity="0.8" />
        <path d="M374 155h34l20-20h44" strokeOpacity="0.8" />
        <path d="M374 180h98" strokeDasharray="6 6" stroke="#8faaff" />
        <path d="M374 205h34l20 20h44" strokeOpacity="0.8" />
      </g>
      {/* Left sensor node */}
      <g>
        <rect x="76" y="110" width="92" height="120" rx="16" fill="#132259" stroke="#60a5fa" strokeWidth="2" />
        <circle cx="122" cy="150" r="16" fill="#0b153d" stroke="#38bdf8" strokeWidth="2.5" />
        <circle cx="122" cy="150" r="6" fill="#38bdf8" />
        <path d="M98 188h14l6-10 8 20 8-20 6 10h14" fill="none" stroke="#ffe600" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="122" y="216" textAnchor="middle" fill="#cbd5f5" fontSize="11" fontWeight="700" fontFamily="sans-serif">
          SENSORS
        </text>
      </g>
      {/* Center microcontroller / CircuitForge core */}
      <g>
        <g stroke="#8faaff" strokeWidth="3" strokeLinecap="round">
          <path d="M256 144h10M256 168h10M256 192h10M374 144h10M374 168h10M374 192h10" />
          <path d="M294 106v10M320 106v10M346 106v10M294 220v10M320 220v10M346 220v10" />
        </g>
        <rect x="266" y="116" width="108" height="104" rx="18" fill="#182b6e" stroke="#8faaff" strokeWidth="2.5" />
        <rect x="284" y="134" width="72" height="68" rx="10" fill="#0e1b4d" stroke="#38bdf8" strokeWidth="1.5" />
        <circle cx="320" cy="160" r="10" fill="none" stroke="#ffe600" strokeWidth="2.5" />
        <path d="M320 150v-6M320 176v-6M310 160h-6M336 160h-6" stroke="#ffe600" strokeWidth="2" strokeLinecap="round" />
        <text x="320" y="191" textAnchor="middle" fill="#e5ecfb" fontSize="10" fontWeight="700" fontFamily="sans-serif">
          CIRCUITFORGE
        </text>
      </g>
      {/* Right AI & ML outputs */}
      <g>
        <rect x="472" y="106" width="96" height="58" rx="12" fill="#132259" stroke="#a78bfa" strokeWidth="2" />
        <text x="520" y="132" textAnchor="middle" fill="#e5ecfb" fontSize="11" fontWeight="700" fontFamily="sans-serif">
          GEMINI VISION
        </text>
        <text x="520" y="149" textAnchor="middle" fill="#a78bfa" fontSize="10" fontWeight="700" fontFamily="sans-serif">
          SCANNER + RAG
        </text>

        <rect x="472" y="176" width="96" height="58" rx="12" fill="#132259" stroke="#34d399" strokeWidth="2" />
        <text x="520" y="202" textAnchor="middle" fill="#e5ecfb" fontSize="11" fontWeight="700" fontFamily="sans-serif">
          XGBOOST ML
        </text>
        <text x="520" y="219" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="700" fontFamily="sans-serif">
          RECOMMENDER
        </text>
      </g>
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <DepthSurface surfaceClassName="rounded-xl shadow-[0_5px_0_#8ca2e2,0_14px_25px_#00002655] focus-within:shadow-[0_5px_0_#8ca2e2,0_0_0_2px_#e5ecfb,0_14px_25px_#00002655]">
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[inherit] bg-white text-ink">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-pale">
        {project.image ? <ImageWithFallback
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]"
        /> : (
          <CircuitBlueprintSvg />
        )}
        <div className="absolute bottom-3 left-4">
          <span className="inline-flex rounded bg-night px-2.5 py-1 text-xs font-bold text-white shadow-[0_4px_10px_#00012b70]" style={{ borderLeft: `3px solid ${project.badgeColor}` }}>
            {project.badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <h3 className="bg-[#0f46a2] px-5 py-3 font-display text-lg font-bold text-white sm:px-6">
          {project.title}
      </h3>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="mb-2 text-sm font-extrabold text-action">
          {project.subtitle}
        </p>
        <p className="mb-4 text-base leading-relaxed text-copy">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded bg-pale px-2 py-1 text-xs font-bold text-ink"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <button type="button" aria-label={`View details for ${project.title}`} className="flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md border border-[#b8cbee] px-3 text-sm font-extrabold text-action transition-colors hover:bg-pale">
                View details <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </DialogTrigger>
            <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto border-[#dbe5f4] bg-white font-body text-ink motion-reduce:animate-none [&>button:last-child]:right-2 [&>button:last-child]:top-2 [&>button:last-child]:grid [&>button:last-child]:size-11 [&>button:last-child]:cursor-pointer [&>button:last-child]:place-items-center [&>button:last-child]:opacity-100 [&>button:last-child]:focus-visible:ring-action">
              <div className="pr-8">
                <DialogTitle className="font-display text-xl font-bold leading-snug">{project.title}</DialogTitle>
                <DialogDescription className="mt-1 font-bold text-action">{project.subtitle}</DialogDescription>
              </div>
              <div className="space-y-4 border-t border-[#dbe5f4] pt-4">
                {[
                  { label: "Challenge", text: project.challenge },
                  { label: "Solution", text: project.solution },
                  { label: "Outcome", text: project.outcome },
                ].map(({ label, text }) => (
                  <div key={label}>
                    <h3 className="mb-1 text-sm font-extrabold text-action">{label}</h3>
                    <p className="text-base leading-relaxed text-copy">{text}</p>
                  </div>
                ))}
                {(project.prototype || project.docs || project.phaseDocs) && (
                  <div className="flex flex-wrap gap-2.5 border-t border-[#dbe5f4] pt-3">
                    {project.prototype && (
                      <a
                        href={project.prototype}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-teal px-3 text-sm font-extrabold text-white transition-colors hover:bg-[#065f7c]"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        Live Prototype
                      </a>
                    )}
                    {project.docs && (
                      <a
                        href={project.docs}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-action px-3 text-sm font-extrabold text-white transition-colors hover:bg-[#173ea8]"
                      >
                        <FileText size={14} aria-hidden="true" />
                        Final Documentation
                      </a>
                    )}
                    {project.phaseDocs && (
                      <a
                        href={project.phaseDocs}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#b8cbee] px-3 text-sm font-extrabold text-action transition-colors hover:bg-pale"
                      >
                        <FileText size={14} aria-hidden="true" />
                        Development Phases
                      </a>
                    )}
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
          {project.prototype && <a
            href={project.prototype}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} prototype`}
            className="flex min-h-11 items-center gap-1.5 rounded-md bg-teal px-3 text-sm font-extrabold text-white transition-colors hover:bg-[#065f7c]"
          >
            <ExternalLink size={14} aria-hidden="true" />
            Prototype
          </a>}
          {project.docs && <a
            href={project.docs}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} documentation`}
            className="flex min-h-11 items-center gap-1.5 rounded-md bg-action px-3 text-sm font-extrabold text-white transition-colors hover:bg-[#173ea8]"
          >
            <FileText size={14} aria-hidden="true" />
            Docs
          </a>}
          {project.phaseDocs && <a
            href={project.phaseDocs}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} development phases documentation`}
            className="flex min-h-11 items-center gap-1.5 rounded-md bg-night px-3 text-sm font-extrabold text-white transition-colors hover:bg-action"
          >
            <FileText size={14} aria-hidden="true" />
            Dev Phases
          </a>}
          {project.video && <a
            href={project.video}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${project.title} video`}
            className="flex min-h-11 items-center gap-1.5 rounded-md bg-action px-3 text-sm font-extrabold text-white transition-colors hover:bg-[#173ea8]"
          >
            <Play size={14} fill="currentColor" aria-hidden="true" />
            Watch video
          </a>}
          {project.github && <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-1.5 rounded-md bg-night px-4 text-sm font-extrabold text-white transition-colors hover:bg-action"
          >
            <Github size={14} />
            Code
          </a>}
        </div>
      </div>
    </article>
    </DepthSurface>
  );
}

export function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="bg-linear-to-b from-[#2020b9] to-night py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionHeading icon={FolderCode} label="Featured Projects" inverse>Things I've <span className="text-sun">Built</span></SectionHeading>
          <p className="mx-auto -mt-5 mb-9 max-w-[35rem] text-center text-base text-white">
            From national hackathon winners to real-world utility apps — projects that solve problems and demonstrate technical depth.
          </p>

          <div className="grid auto-rows-fr gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
      </div>
    </section>
  );
}
