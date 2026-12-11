import { MapPin, GraduationCap, Trophy, Code2, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { portrait } from "./Hero";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { currentCgpa } from "../portfolio";

export function About() {
  const stats = [
    { label: "CGPA", value: currentCgpa, icon: GraduationCap },
    { label: "Hackathons Won", value: "2+", icon: Trophy },
    { label: "Projects Built", value: "5+", icon: Code2 },
    { label: "Location", value: "Mumbai", icon: MapPin },
  ];

  return (
    <section id="about" tabIndex={-1} className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionHeading icon={UserRound} label="About Me">Turning Ideas Into <span className="text-violet">Real Solutions</span></SectionHeading>

          <div className="grid items-start gap-8 md:grid-cols-[0.8fr_1.4fr] lg:gap-16">
            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-xl bg-pale shadow-[0_8px_22px_#00205723]">
              <ImageWithFallback src={portrait} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover grayscale transition duration-300 hover:grayscale-0 motion-reduce:transition-none" />
            </div>
            <div className="space-y-4 text-base leading-relaxed text-copy">
              <p>
                I’m a final-year Information Technology engineering student at Datta Meghe College of Engineering, Airoli, with a <strong className="text-ink">{currentCgpa} CGPA</strong>. I built a loan assessment system during my internship at Central Bank of India and helped develop and maintain my college’s live placement ERP.
              </p>
              <p>
                In 2025, I <strong className="text-ink">led a team of 6 to win Smart India Hackathon</strong> — India's
                largest national-level hackathon — in the Software Category. Our project, Ashajyoti, tackled rural
                healthcare delivery using Android, AI symptom triage, telemedicine, and offline-first architecture.
              </p>
              <p>
                My work spans React and Node.js applications, Android development with Kotlin, and serverless infrastructure on Cloudflare and AWS.
              </p>
              <p>
                I speak English, Hindi, and Marathi. Outside of development, I enjoy sports, reading, and chess.
              </p>
              <dl className="grid grid-cols-2 gap-x-3 gap-y-5 border-t border-[#dbe5f4] pt-5 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <s.icon size={18} className="mb-1 text-action" aria-hidden="true" />
                  <dt className="order-last text-sm">{s.label}</dt>
                  <dd className="font-display text-lg font-bold text-ink">{s.value}</dd>
                </div>
              ))}
              </dl>
            </div>
          </div>
      </div>
    </section>
  );
}

export function SectionHeading({ children, icon: Icon, label, inverse = false }: { children: React.ReactNode; icon: LucideIcon; label: string; inverse?: boolean }) {
  return (
    <header className="mb-9 text-center sm:mb-11">
      <p className={`mb-2 inline-flex items-center gap-2 font-display text-sm font-semibold ${inverse ? "text-white" : "text-action"}`}>
        <Icon size={17} aria-hidden="true" /> {label}
      </p>
      <h2 className={`font-display text-[clamp(1.75rem,4vw,2.375rem)] font-bold leading-tight tracking-[-0.025em] ${inverse ? "text-white" : "text-ink"}`}>
        {children}
      </h2>
    </header>
  );
}
