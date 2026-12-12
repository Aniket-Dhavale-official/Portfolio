import { Github, Linkedin, Mail } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <BrandLogo variant="gold" className="h-9 w-auto" />
          <p className="text-sm text-[#d9e2f4]">
            Aniket Dhavale · IT Engineering Student · Mumbai
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { icon: Github, href: "https://github.com/Aniket-Dhavale-official", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/aniket-dhavale-ab7bb2356", label: "LinkedIn" },
            { icon: Mail, href: "mailto:aniketvdhavale1801@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="grid size-11 place-items-center rounded-full bg-pale text-ink transition-colors hover:bg-action hover:text-white focus-visible:outline-white"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
        </div>

        <p className="border-t border-white/25 py-5 text-center text-sm text-[#d9e2f4]">
          © 2025 Aniket Dhavale. Built with React & Tailwind.
        </p>
      </div>
    </footer>
  );
}
