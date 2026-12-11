import { GraduationCap, Award } from "lucide-react";
import { SectionHeading } from "./About";
import { currentCgpa } from "../portfolio";

const education = [
  {
    degree: "Bachelor of Engineering — Information Technology",
    institution: "Datta Meghe College of Engineering, Airoli",
    board: "Mumbai University",
    year: "Expected 2027",
    score: `${currentCgpa} CGPA`,
    scoreLabel: "Current CGPA",
    highlight: true,
    color: "#00c8e8",
    icon: GraduationCap,
    achievements: [
      "Maintaining top academic performance while leading hackathon teams",
      "Active participant in TechGITS bootcamps and university technical events",
      "Led team to Smart India Hackathon 2025 national victory",
    ],
  },
  {
    degree: "Class XII (HSC) — Science, Computer Science",
    institution: "Smt. Sulochanadevi Singhania School, Thane",
    board: "ISC Board",
    year: "2021 – 2023",
    score: "94.8%",
    scoreLabel: "Percentage",
    highlight: false,
    color: "#a78bfa",
    icon: Award,
    achievements: [
      "Strong foundation in programming and mathematics",
    ],
  },
  {
    degree: "Class X (SSC) — Science, Computer Application",
    institution: "Smt. Sulochanadevi Singhania School, Thane",
    board: "ISC Board",
    year: "2021",
    score: "95.6%",
    scoreLabel: "Percentage",
    highlight: false,
    color: "#34d399",
    icon: Award,
    achievements: [
      "Awarded for outstanding performance in Science and Mathematics",
    ],
  },
];

export function Education() {
  return (
    <section id="education" tabIndex={-1} className="bg-pale py-16 sm:py-20">
      <div className="mx-auto max-w-[960px] px-6 sm:px-10">
          <SectionHeading icon={GraduationCap} label="Education">Academic <span className="text-violet">Background</span></SectionHeading>

          <div className="space-y-5">
            {education.map((edu) => (
              <article key={edu.degree} className="grid overflow-hidden rounded-lg bg-white shadow-[0_3px_10px_#1c386827] transition-shadow hover:shadow-[0_6px_18px_#1c386834] sm:grid-cols-[9rem_1fr]">
                  {/* Score badge */}
                  <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 px-5 py-4 sm:flex-col sm:justify-center sm:px-3 ${edu.highlight ? "bg-[#d7e5fd]" : "bg-[#eef2fc]"}`}>
                    <edu.icon size={27} className="text-action" aria-hidden="true" />
                    <span className="font-display text-lg font-bold text-ink">
                      {edu.score}
                    </span>
                    <span className="text-sm font-bold text-copy">
                      {edu.scoreLabel}
                    </span>
                  </div>

                  <div className="min-w-0 p-5 sm:p-6">
                      <h3 className="mb-1 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                        {edu.degree}
                      </h3>
                    <p className="mb-1 text-base font-bold text-violet">
                      {edu.institution} &middot; {edu.board}
                    </p>
                    <p className="mb-3 text-base font-extrabold text-[#226d00]">{edu.year}</p>

                    <ul className="space-y-1.5">
                      {edu.achievements.map((a, ai) => (
                        <li
                          key={ai}
                          className="flex gap-2 text-sm leading-relaxed text-copy"
                        >
                          <span
                            className="mt-2 size-1 shrink-0 rounded-full bg-action"
                          />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
              </article>
            ))}
          </div>
      </div>
    </section>
  );
}
