import { SectionHeading } from "./About";
import { Trophy, Users, Code2, BookOpen, BriefcaseBusiness, ArrowUpRight, Landmark, GraduationCap } from "lucide-react";

const professionalExperience = [
  {
    year: "Jul 2026 – Aug 2026",
    title: "Full Stack Web Developer (Intern)",
    org: "D.I.T Central Bank of India, Belapur",
    type: "Internship",
    icon: Landmark,
    links: [{ label: "View internship project", href: "https://canva.link/ntm1e8co3rvu4wv" }],
    points: [
      "Built an MSME Loan Assessment System with 20+ loan calculators, automated eligibility and loan amount calculations, assessment management, analytics, and reporting.",
      "Integrated React, Node.js, Express.js, Prisma ORM, and MySQL; implemented Google Authenticator TOTP and prepared LDAP/Active Directory integration for future deployment.",
    ],
  },
  {
    year: "2025 – 2026",
    title: "Full Stack Developer",
    org: "Datta Meghe College of Engineering",
    type: "Development",
    icon: GraduationCap,
    links: [{ label: "Visit Placement ERP", href: "https://dmceplacement.com" }],
    points: [
      "Built and deployed a cloud-based Placement ERP with portals for students, TPO staff, training and placement coordinators, companies, and administrators.",
      "Implemented job posting, student profiles, applicant tracking, analytics, reporting, email notifications, and role-based access.",
      "Built React interfaces and REST APIs with Hono.js and Node.js, using Cloudflare Workers, D1, and R2 alongside Git and Vercel. Maintained the live platform based on institutional needs and user feedback.",
    ],
  },
];

const activities = [
  {
    year: "2025",
    title: "Smart India Hackathon — National Winner",
    org: "Government of India",
    type: "Hackathon",
    icon: Trophy,
    color: "#f59e0b",
    points: [
      "Led a team of 6 members to develop Ashajyoti — a rural healthcare platform addressing ASHA worker digital inclusion.",
      "Competed against thousands of teams nationwide across India's largest government-backed hackathon.",
      "Delivered a full production-grade Android + Web solution with offline-first architecture, AI triage, and WebRTC telemedicine.",
      "Won in the Software Category at the national level — the highest recognition in the competition.",
    ],
  },
  {
    year: "2025",
    title: "HackHive Hackathon — 1st Place",
    org: "SHAIDS, DMCE",
    type: "Hackathon",
    icon: Trophy,
    color: "#a78bfa",
    points: [
      "Built and deployed a full-featured Hackathon Management System (MERN stack) within the hackathon timeline.",
      "Designed the platform that was itself used to run the HackHive event — a full-circle achievement.",
      "Implemented participant management, team formation, email-based judging, and admin dashboard.",
    ],
  },
  {
    year: "2025",
    title: "Team Shiledar — SIH 2024 Contributor",
    org: "Smart India Hackathon 2024",
    type: "Collaboration",
    icon: Users,
    color: "#60a5fa",
    points: [
      "Contributed as an unofficial technical member to Team Shiledar, which won SIH 2024.",
      "Provided support in system design, code review, and feature development during the competition.",
    ],
  },
  {
    year: "2024",
    title: "GITS Hackathon Participant",
    org: "TechGITS, DMCE",
    type: "Hackathon",
    icon: Code2,
    color: "#34d399",
    points: [
      "Built GrowKaro — a skill-based passive income platform — during the hackathon.",
      "Delivered a working MVP connecting students to internships and earning opportunities within the event timeline.",
    ],
  },
  {
    year: "2024",
    title: "Bootcamp — Java App Development & Python ML",
    org: "TechGITS, DMCE College",
    type: "Training",
    icon: BookOpen,
    links: [
      { label: "Java App Development credential", href: "https://drive.google.com/file/d/1vtoy71QakjqBFZs42ZskFIAMi0zv_D-a/view?usp=sharing" },
      { label: "Python and ML credential", href: "https://drive.google.com/file/d/15f25uANshIGV3j2p0WlAqRg96XCTYQ51/view?usp=sharing" },
    ],
    color: "#00c8e8",
    points: [
      "Completed intensive bootcamp on Java Application Development covering enterprise-grade patterns.",
      "Trained in Python and Machine Learning basics — foundational knowledge applied in subsequent AI projects.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionHeading icon={BriefcaseBusiness} label="Experience & Activities">My <span className="text-violet">Journey</span></SectionHeading>
          <h3 className="mb-5 font-display text-xl font-bold text-ink">Professional Experience</h3>
          <div className="mb-14 grid gap-5 lg:grid-cols-2">
            {professionalExperience.map((ev) => (
              <article key={ev.title} className="flex h-full flex-col rounded-xl border border-[#cad9f1] bg-pale p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-action px-2.5 py-1 text-xs font-extrabold text-white">
                    <ev.icon size={14} aria-hidden="true" /> {ev.type}
                  </span>
                  <span className="text-sm font-extrabold text-[#226d00]">{ev.year}</span>
                </div>
                <h4 className="font-display text-lg font-bold leading-snug text-ink">{ev.title}</h4>
                <p className="mt-1 text-sm font-bold text-violet">{ev.org}</p>
                <ul className="mt-4 space-y-2">
                  {ev.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-copy">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-action" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {ev.links.map(({ label, href }) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 rounded-md border border-action px-3 text-sm font-bold text-action transition-colors hover:bg-action hover:text-white">
                      {label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <h3 className="mb-5 font-display text-xl font-bold text-ink">Hackathons & Activities</h3>
            <ol className="relative space-y-6 before:absolute before:inset-y-0 before:left-4 before:w-[3px] before:-translate-x-1/2 before:rounded-full before:bg-night md:before:left-1/2">
              {activities.map((ev, i) => (
                <li key={`${ev.year}-${ev.title}`} className="relative pl-11 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                  <span className="absolute left-4 top-4 z-10 grid size-8 -translate-x-1/2 place-items-center rounded-full border-[3px] border-[#0f46a2] bg-white text-ink md:left-1/2">
                    <ev.icon size={15} aria-hidden="true" />
                  </span>
                  <article className={`relative min-w-0 rounded-lg bg-[#0f46a2] p-4 text-white shadow-[0_5px_14px_#00205724] before:absolute before:-left-1 before:top-6 before:size-4 before:rotate-45 before:bg-[#0f46a2] sm:p-5 ${i % 2 ? "md:col-start-2" : "md:before:left-auto md:before:-right-1"}`}>
                        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-extrabold">
                          <span className="rounded bg-[#00245d] px-2 py-1">{ev.type}</span>
                          <span>• {ev.year}</span>
                        </div>
                        <h3 className="font-display text-base font-semibold leading-snug sm:text-lg">
                          {ev.title}
                        </h3>
                        <p className="mt-1 text-sm font-bold text-[#e5ecfb]">
                          {ev.org}
                        </p>

                    <ul className="mt-3 space-y-1.5">
                      {ev.points.map((pt, pi) => (
                        <li
                          key={pi}
                          className="flex gap-2 text-sm leading-relaxed"
                        >
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-white" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    {ev.links && <div className="mt-3 flex flex-wrap gap-2">
                      {ev.links.map(({ label, href }) => (
                        <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 rounded-md border border-white/60 px-3 text-sm font-bold hover:bg-white hover:text-ink focus-visible:outline-white">
                          {label} <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      ))}
                    </div>}
                  </article>
                </li>
              ))}
            </ol>
      </div>
    </section>
  );
}
