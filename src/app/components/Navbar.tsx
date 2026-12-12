import { useState, useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [active, setActive] = useState("#hero");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(({ href }) => document.querySelector(href));
    const update = () => {
      const index = sections.reduce((current, section, i) => section && section.getBoundingClientRect().top <= 110 ? i : current, 0);
      setActive(links[Math.max(0, index)].href);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const followLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!open || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.querySelector<HTMLElement>(href);
    if (!section) return;
    event.preventDefault();
    window.history.pushState(null, "", href);
    setOpen(false);
    requestAnimationFrame(() => {
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: "start" });
    });
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-white font-display shadow-[0_1px_5px_#23395527]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-[65px] max-w-[1216px] items-center justify-between gap-6 px-6 sm:px-10">
        <a href="#hero" onClick={() => setOpen(false)} aria-label="Aniket Dhavale — Home" className="inline-flex min-h-11 items-center text-ink transition-colors hover:text-action">
          <BrandLogo className="h-8 w-auto" />
        </a>
        <button
          ref={trigger}
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="portfolio-navigation"
          className="grid size-11 cursor-pointer place-items-center rounded-md text-ink hover:bg-pale lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="portfolio-navigation" aria-label="Main navigation" className={`${open ? "flex" : "hidden"} absolute right-0 top-full max-h-[calc(100dvh-65px)] w-[min(82vw,340px)] flex-col gap-1 overflow-y-auto bg-night p-5 text-white shadow-xl lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:overflow-visible lg:bg-transparent lg:p-0 lg:text-ink lg:shadow-none`}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "location" : undefined}
              onClick={(event) => followLink(event, l.href)}
              className="relative flex min-h-11 items-center rounded px-3 text-[15px] font-semibold transition-colors hover:bg-white/10 focus-visible:outline-white aria-[current=location]:bg-white/15 lg:px-0 lg:hover:bg-transparent lg:hover:text-[#143ee1] lg:focus-visible:outline-action lg:aria-[current=location]:bg-transparent lg:aria-[current=location]:text-[#143ee1] lg:after:absolute lg:after:inset-x-0 lg:after:bottom-1 lg:after:h-0.5 lg:after:rounded-full lg:hover:after:bg-[#143ee1] lg:aria-[current=location]:after:bg-[#143ee1]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(event) => followLink(event, "#contact")}
            className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-action px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1a047e] focus-visible:outline-white lg:mt-0 lg:focus-visible:outline-action"
          >
            Hire Me
          </a>
        </nav>

      </div>
    </header>
  );
}
