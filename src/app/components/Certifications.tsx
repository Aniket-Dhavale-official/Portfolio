import { SectionHeading } from "./About";
import { BadgeCheck, Trophy, Zap, Star, Award, ArrowUpRight } from "lucide-react";

const certifications = [
  {
    title: "The Complete Python Developer",
    issuer: "Udemy",
    href: "https://drive.google.com/file/d/1hNIPU7vN6tFkDZFgQ1cgm_XYzX2eHSFl/view?usp=sharing",
    type: "Certification",
    color: "#f59e0b",
    icon: BadgeCheck,
    description: "Comprehensive Python course covering core programming, scripting, data handling, and project-based learning.",
  },
  {
    title: "Learn Generative AI",
    issuer: "Capgemini EduBridge",
    href: "https://drive.google.com/file/d/13_n009iol3XgDPsim_mxq-Ls55mhMEQM/view?usp=sharing",
    type: "Certification",
    color: "#a78bfa",
    icon: Zap,
    description: "Industry-led program by Capgemini covering foundations of Generative AI, LLMs, and practical AI application development.",
  },
  {
    title: "Python Full Stack",
    issuer: "EduSkills",
    href: "https://drive.google.com/file/d/1Y5YXNwwgvvelRgYrWuIrF2Etzd6XIb3h/view?usp=sharing",
    type: "Certification",
    color: "#34d399",
    icon: BadgeCheck,
    description: "End-to-end Python full-stack development certification covering Django/Flask, REST APIs, databases, and deployment.",
  },
  {
    title: "AWS Cloud Practitioner Certification Course",
    issuer: "Capgemini CSR & EduBridge",
    type: "Course",
    color: "#f59e0b",
    icon: Zap,
    description: "Cloud fundamentals course covering core AWS services, cloud concepts, security, architecture, pricing, and support.",
  },
];

const achievements = [
  {
    title: "Smart India Hackathon 2025",
    subtitle: "National Winner — Software Category (PS25018)",
    href: "https://drive.google.com/file/d/1O_csa9487ezvK93tM2nNkabUtYoer5Sw/view?usp=sharing",
    detail: "Led team of 6 to build Ashajyoti, a rural healthcare platform. Won at the national level — India's largest government-backed hackathon.",
    color: "#f59e0b",
    icon: Trophy,
    tag: "🏆 National Level",
  },
  {
    title: "HackHive Hackathon (SHAIDS 2025)",
    subtitle: "Winner — SHAIDS Inter-department 12-Hour Hackathon",
    detail: "Built a complete Hackathon Management System (MERN) within the competition timeline. Platform was used to run the event itself.",
    color: "#a78bfa",
    icon: Trophy,
    tag: "🥇 1st Place",
  },
  {
    title: "Bid2Pitch",
    subtitle: "Hackathon Organizer",
    detail: "Organized the inter-department hackathon at Technitude, GITS 2026.",
    icon: Star,
    tag: "Organizer",
  },
  {
    title: "AI for Bharat 2026",
    subtitle: "National Hackathon",
    detail: "Selected for the second round.",
    icon: Star,
    tag: "Round 2",
  },
  {
    title: "Failure Files",
    subtitle: "Engineering Courtroom — Technitude",
    detail: "Presented a real-life engineering case and placed second.",
    href: "https://drive.google.com/file/d/1_veJTGjzwUnxYyif0LbUfMX5ox1bZclk/view?usp=sharing",
    icon: Trophy,
    tag: "2nd Place",
  },
  {
    title: "Milestone 2026 Volleyball",
    subtitle: "Inter-department Competition",
    detail: "Named Best Server and placed second.",
    icon: Trophy,
    tag: "Best Server",
  },
  {
    title: "Universal Human Values (UHV) Event",
    subtitle: "Student Volunteer — July 2024",
    detail: "Volunteered at Datta Meghe College of Engineering.",
    href: "https://drive.google.com/file/d/1lj1XDLrEuWavKM1uMP7pJgUnWXZeRidM/view?usp=sharing",
    icon: Star,
    tag: "Volunteer",
  },
  {
    title: "Team Shiledar — SIH 2024",
    subtitle: "Technical Contributor",
    detail: "Contributed as an unofficial technical member to Team Shiledar, which won Smart India Hackathon 2024.",
    color: "#60a5fa",
    icon: Star,
    tag: "🌟 SIH 2024",
  },
  {
    title: "GITS Hackathon 2024",
    subtitle: "Participant",
    detail: "Built GrowKaro — a skill-based passive income platform — and presented to judges at the TechGITS DMCE hackathon.",
    color: "#34d399",
    icon: Star,
    tag: "💡 Finalist",
  },
];

function CredentialLink({ href, title }: { href: string; title: string }) {
  return (
    <a href={href} aria-label={`View credential for ${title}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 w-fit items-center gap-1 rounded-md px-2 text-sm font-bold text-action hover:bg-pale">
      View credential <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="border-t border-[#e2e8f3] bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionHeading icon={Award} label="Credentials & Awards">
            Certifications &{" "}
            <span className="text-violet">Achievements</span>
          </SectionHeading>

          {/* Certifications */}
          <h3 className="mb-4 font-display text-lg font-semibold text-ink">
            Certifications
          </h3>
          <div className="mb-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {certifications.map((cert) => (
              <article key={cert.title} className="flex flex-col gap-3 rounded-lg border border-[#dbe5f4] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                <div className="grid size-10 place-items-center rounded-lg bg-pale text-action">
                  <cert.icon size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="mb-0.5 font-display text-base font-semibold">
                    {cert.title}
                  </p>
                  <p className="text-sm font-bold text-violet">
                    {cert.issuer}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-copy">
                  {cert.description}
                </p>
                <span className="mt-auto self-start rounded bg-pale px-2 py-1 text-xs font-bold text-ink">
                  {cert.type}
                </span>
                {cert.href && <CredentialLink href={cert.href} title={cert.title} />}
              </article>
            ))}
          </div>

          {/* Achievements */}
          <h3 className="mb-4 font-display text-lg font-semibold text-ink">
            Honors & Activities
          </h3>
          <div className="grid md:grid-cols-2 gap-5">
            {achievements.map((ach) => (
              <article key={ach.title} className="flex gap-3 rounded-lg border border-[#dbe5f4] bg-white p-5 shadow-sm sm:gap-4">
                <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-pale text-action">
                  <ach.icon size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <p className="font-display text-base font-semibold">
                      {ach.title}
                    </p>
                    <span className="rounded bg-pale px-2 py-1 text-xs font-bold text-ink">
                      {ach.tag}
                    </span>
                  </div>
                  <p className="mb-2 text-sm font-bold text-violet">
                    {ach.subtitle}
                  </p>
                  <p className="text-sm leading-relaxed text-copy">
                    {ach.detail}
                  </p>
                  {ach.href && <CredentialLink href={ach.href} title={ach.title} />}
                </div>
              </article>
            ))}
          </div>
      </div>
    </section>
  );
}
