import { useState } from "react";
import { Boxes, Braces, CodeXml, Database, HeartPulse, Laptop, LaptopMinimal, Network, Plug, Sparkles, Workflow } from "lucide-react";
import { SectionHeading } from "./About";
import { DepthSurface } from "./DepthSurface";

const skillGroups = [
  {
    category: "Languages",
    icon: Braces,
    columns: "lg:col-span-4",
    skills: ["Core Java", "Python", "JavaScript", "Kotlin", "C Language"],
  },
  {
    category: "Web & Frameworks",
    icon: CodeXml,
    columns: "lg:col-span-5",
    skills: ["React", "Node.js", "Express.js", "Prisma ORM", "Hono.js", "REST APIs", "Bootstrap"],
  },
  {
    category: "Databases",
    icon: Database,
    columns: "lg:col-span-3",
    skills: ["MySQL", "MongoDB", "Cloudflare D1", "SQLite"],
  },
  {
    category: "Cloud, Tools & Platforms",
    icon: Laptop,
    columns: "lg:col-span-6",
    skills: ["Cloudflare Workers", "Cloudflare R2", "AWS DynamoDB", "AWS EventBridge", "Vercel", "Git & GitHub", "Android (Kotlin)", "WebRTC", "MERN Stack"],
  },
  {
    category: "AI / ML",
    icon: Sparkles,
    columns: "lg:col-span-3",
    skills: ["Python ML Basics", "Generative AI", "AI Symptom Triage"],
  },
  {
    category: "Core CS",
    icon: Workflow,
    columns: "lg:col-span-3",
    skills: ["DSA in Java", "System Design", "OOP Concepts"],
  },
];

const logos = import.meta.glob("../../assets/skill-icons/*.svg", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const brands: Record<string, string> = {
  "Core Java": "java", Python: "python", JavaScript: "javascript", Kotlin: "kotlin", "C Language": "c",
  React: "react", "Node.js": "nodejs", "Express.js": "express", "Prisma ORM": "prisma", "Hono.js": "hono", Bootstrap: "bootstrap",
  MySQL: "mysql", MongoDB: "mongodb", "Cloudflare D1": "cloudflare", SQLite: "sqlite",
  "Cloudflare Workers": "cloudflare", "Cloudflare R2": "cloudflare", "AWS DynamoDB": "amazonwebservices", "AWS EventBridge": "amazonwebservices",
  Vercel: "vercel", "Git & GitHub": "git github", "Android (Kotlin)": "android", WebRTC: "webrtc", "MERN Stack": "mongodb express react nodejs",
  "Python ML Basics": "python", "DSA in Java": "java",
};
const conceptIcons = {
  "REST APIs": Plug,
  "Generative AI": Sparkles,
  "AI Symptom Triage": HeartPulse,
  "System Design": Network,
  "OOP Concepts": Boxes,
};

function SkillLogo({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const src = logos[`../../assets/skill-icons/${name}.svg`];
  return src && !failed
    ? <img src={src} alt="" width={16} height={16} loading="lazy" onError={() => setFailed(true)} className="size-4 object-contain saturate-[.65] transition-[filter] group-hover/skill:saturate-100" />
    : <CodeXml size={16} />;
}

function SkillChip({ name }: { name: string }) {
  const brand = brands[name];
  const Icon = conceptIcons[name as keyof typeof conceptIcons] ?? CodeXml;
  return (
    <li className="group/skill inline-flex min-h-9 max-w-full items-center gap-2 rounded-md border border-[#e0e8f5] bg-[#f7f9fd] px-2.5 py-1.5 text-sm font-bold text-copy transition-colors hover:border-[#bacde9] hover:bg-pale">
      <span aria-hidden="true" className="inline-flex min-w-4 shrink-0 items-center justify-center gap-0.5 text-action">
        {brand ? brand.split(" ").map((logo) => <SkillLogo key={logo} name={logo} />) : <Icon size={16} />}
      </span>
      <span className="min-w-0 [overflow-wrap:anywhere]">{name}</span>
    </li>
  );
}

export function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="border-y border-[#e0e8f5] bg-[#f3f7fd] py-16 text-ink sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <SectionHeading icon={LaptopMinimal} label="Technical Skills">
          My Tech <span className="text-violet">Stack</span>
        </SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {skillGroups.map(({ category, icon: Icon, columns, skills }) => (
            <DepthSurface key={category} className={columns} strength={2} surfaceClassName="rounded-xl border border-[#dbe5f4] bg-white p-5 shadow-[0_3px_10px_#00205709]">
              <article>
                <header className="mb-4 flex items-center justify-between gap-2 border-b border-[#e8eef7] pb-3.5">
                  <h3 className="flex min-w-0 items-center gap-2.5 font-display text-base font-semibold leading-snug">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-pale text-action">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    {category}
                  </h3>
                  <span className="shrink-0 rounded bg-[#f1f5fb] px-2 py-0.5 text-xs font-extrabold tabular-nums text-copy">
                    <span className="sr-only">Skills: </span>{String(skills.length).padStart(2, "0")}
                  </span>
                </header>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => <SkillChip key={skill} name={skill} />)}
                </ul>
              </article>
            </DepthSurface>
          ))}
        </div>
      </div>
    </section>
  );
}
