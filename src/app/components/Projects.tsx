import { Github, FolderCode, ArrowUpRight, Play } from "lucide-react";
import { SectionHeading } from "./About";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DepthSurface } from "./DepthSurface";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";
import ashajyotiImage from "../../imports/Ashajyoti_Project.png";
import hackathonManagementImage from "../../imports/Hackathon_Management_System.png";
import aiForBharatImage from "../../imports/AI_For_Bharat.png";

const projects = [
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
    github: "https://github.com/Aniket-Dhavale-official",
    video: "https://youtu.be/6MIZS3_SSHU",
    image: ashajyotiImage,
    imageFit: "contain",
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
    image: aiForBharatImage,
    imageFit: "contain",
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
    github: "https://github.com/Aniket-Dhavale-official",
    video: "https://drive.google.com/file/d/1Y_wts0NlSiamhkMOUzm9eq6Kzf3IDmny/view?usp=sharing",
    image: hackathonManagementImage,
    imageFit: "contain",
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
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=340&fit=crop&auto=format",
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
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=340&fit=crop&auto=format",
  },
];

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <DepthSurface surfaceClassName="rounded-xl shadow-[0_5px_0_#8ca2e2,0_14px_25px_#00002655] focus-within:shadow-[0_5px_0_#8ca2e2,0_0_0_2px_#e5ecfb,0_14px_25px_#00002655]">
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[inherit] bg-white text-ink">
      {/* Image */}
      <div className="relative aspect-[2.15] overflow-hidden bg-pale">
        {project.image ? <ImageWithFallback
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`size-full transition-transform duration-300 motion-safe:group-hover:scale-[1.025] ${project.imageFit === "contain" ? "object-contain" : "object-cover"}`}
        /> : (
          <svg aria-hidden="true" viewBox="0 0 600 280" className="size-full bg-[#111d52]" preserveAspectRatio="xMidYMid slice">
            <path d="M0 70h600M0 140h600M0 210h600M150 0v280M300 0v280M450 0v280" stroke="#32457b" />
            <path d="M196 140h52m104 0h52" stroke="#8faaff" strokeWidth="3" strokeDasharray="5 6" />
            <g fill="#202f69" stroke="#8faaff" strokeWidth="2">
              <rect x="96" y="90" width="100" height="100" rx="20" />
              <rect x="248" y="90" width="104" height="100" rx="20" />
              <rect x="404" y="90" width="100" height="100" rx="20" />
            </g>
            <g fill="none" stroke="#e5ecfb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M129 118h34v44h-34zM136 129h20m-20 10h20m-20 10h12" />
              <rect x="279" y="123" width="42" height="36" rx="5" />
              <path d="M279 134h42m-31-16v9m20-9v9m-21 16h4m5 0h4m5 0h4m-22 7h4m5 0h4" />
              <path d="m432 135 44-15-14 42-10-17-20-10zm20 10 24-25" />
            </g>
          </svg>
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
              </div>
            </DialogContent>
          </Dialog>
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
