import { SectionHeading } from "./About";
import { Mail, MapPin, Github, Linkedin, Headset, Code2 } from "lucide-react";
import { leetCodeUrl } from "../portfolio";

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "aniketvdhavale1801@gmail.com",
      href: "mailto:aniketvdhavale1801@gmail.com",
      color: "#00c8e8",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Thane, Mumbai, India",
      color: "#f59e0b",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "Aniket-Dhavale-official",
      href: "https://github.com/Aniket-Dhavale-official",
      color: "#a78bfa",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "aniket-dhavale-ab7bb2356",
      href: "https://www.linkedin.com/in/aniket-dhavale-ab7bb2356",
      color: "#60a5fa",
    },
    {
      icon: Code2,
      label: "LeetCode",
      value: "Aniket_Dhavale",
      href: leetCodeUrl,
    },
  ];

  return (
    <section id="contact" tabIndex={-1} className="bg-pale py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <SectionHeading icon={Headset} label="Contact">Let's <span className="text-violet">Connect</span></SectionHeading>
          <p className="mx-auto -mt-5 mb-9 max-w-lg text-center text-base leading-relaxed text-copy">
            I'm open to internships, collaborative projects, and full-time opportunities.
          </p>

          <div className="mx-auto max-w-3xl rounded-xl bg-white p-5 shadow-[0_6px_18px_#00205720] sm:p-8">
              <div className="mb-6 grid gap-2 sm:grid-cols-2">
                {contactInfo.map((c) => {
                  const ContactItem = c.href ? "a" : "div";
                  const external = c.href?.startsWith("http");
                  return (
                  <ContactItem
                    key={c.label}
                    href={c.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className={`flex min-h-11 min-w-0 items-center gap-3 rounded-md px-1 py-2 sm:px-2 ${c.href ? "transition-colors hover:bg-pale" : ""} ${c.label === "Email" ? "sm:col-span-2" : ""}`}
                  >
                    <div className="grid size-10 shrink-0 place-items-center rounded-full bg-pale text-action">
                      <c.icon size={17} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-copy">
                        {c.label}
                      </p>
                      <p className="text-base font-extrabold [overflow-wrap:anywhere] text-ink">
                        {c.value}
                      </p>
                    </div>
                  </ContactItem>
                  );
                })}
              </div>

              {/* Availability badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-[#edf8ef] px-3 py-2.5">
                <span className="size-2 shrink-0 rounded-full bg-[#237740]" />
                <span className="text-sm font-bold text-[#216133]">
                  Available for internships &amp; opportunities
                </span>
              </div>
          </div>
      </div>
    </section>
  );
}
