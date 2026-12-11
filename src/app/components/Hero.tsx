import { Github, Linkedin, Mail, Download, ArrowDown, Code2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DepthSurface } from "./DepthSurface";
import { currentCgpa, leetCodeUrl } from "../portfolio";
import resumeUrl from "../../imports/Aniket_Dhavale_Resume.pdf?url";
import portrait from "../../imports/Aniket_Dhavale_Portrait.jpg";

export { portrait };

const nodes = [
  [20, 106], [74, 153], [102, 57], [199, 89], [263, 26], [345, 85], [406, 37], [491, 103],
  [626, 54], [736, 93], [818, 43], [926, 89], [1002, 27], [1080, 121], [1165, 64], [1239, 105], [1312, 36], [1392, 137],
  [23, 330], [81, 275], [47, 462], [101, 498], [21, 597], [137, 618], [198, 544], [259, 680], [355, 609], [437, 663],
  [542, 580], [601, 665], [668, 607], [741, 675], [801, 587], [909, 655], [966, 607], [1044, 687],
  [1152, 602], [1198, 670], [1264, 555], [1326, 631], [1399, 556], [1357, 450], [1277, 416], [1411, 360],
  [1333, 309], [1385, 244], [1298, 193], [1236, 251], [774, 182], [714, 231], [761, 309], [685, 378],
];

function Particles() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 714" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full text-[#54708a]">
      {nodes.flatMap(([x, y], i) => nodes.slice(i + 1).map(([a, b], j) => {
        const distance = Math.hypot(a - x, b - y);
        return distance < 139 ? <line key={`${i}-${j}`} x1={x} y1={y} x2={a} y2={b} stroke="currentColor" strokeOpacity={(1 - distance / 170) * 0.32} /> : null;
      }))}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 3 : 1.8} fill="currentColor" fillOpacity={i % 4 === 0 ? 0.43 : 0.28} />)}
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      tabIndex={-1}
      className="relative isolate flex min-h-[min(700px,calc(100svh-65px))] flex-col justify-center overflow-hidden border-b border-[#e4e8f0] bg-paper bg-[radial-gradient(ellipse_at_78%_45%,#dce9ff_0%,#edf2ff_26%,transparent_59%)]"
    >
      <Particles />
      <div className="relative mx-auto w-full max-w-[1216px] px-6 pb-24 pt-12 sm:px-10 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-[1.18fr_1fr] lg:gap-16">
          {/* Text */}
          <div>
            <div className="mb-2">
              <span className="font-display text-lg font-semibold text-ink sm:text-[23px]">
                &gt; Hello, World!
              </span>
            </div>

            <h1 className="mb-4 font-display text-[clamp(2.5rem,5.15vw,4.6rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-ink">
              Aniket <span className="text-teal">Dhavale</span>
            </h1>

            <p className="mb-4 max-w-[35rem] font-display text-[17px] font-semibold leading-relaxed text-ink sm:text-xl">
              Final-Year IT Engineering Student &middot; <span className="text-teal">SIH 2025 Champion</span> &middot; Full-Stack Developer
            </p>

            <p className="mb-7 max-w-[32rem] text-base font-semibold leading-[1.7] text-copy">
              I’m pursuing a B.E. in Information Technology at Datta Meghe College of Engineering, Airoli, with expected graduation in 2027. I build full-stack applications and have hands-on experience with cloud infrastructure and applied AI.
            </p>

            <div className="mb-6 flex flex-wrap gap-3">
              <a
                href="mailto:aniketvdhavale1801@gmail.com"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-action px-6 text-base font-extrabold text-white shadow-[0_4px_0_#123c98,0_9px_17px_#1858c735] transition-[background-color,translate,box-shadow] hover:bg-[#173ea8] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-1 active:shadow-[0_1px_0_#123c98]"
              >
                <Mail size={15} />
                Get In Touch
              </a>
              <a
                href={resumeUrl}
                download="Aniket_Dhavale_Resume.pdf"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#aac0e9] bg-white px-5 text-base font-extrabold text-action shadow-[0_3px_0_#d9e4f8] transition-[background-color,translate,box-shadow] hover:border-action hover:bg-pale motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-1 active:shadow-none"
              >
                <Download size={15} />
                Resume
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { icon: Github, href: "https://github.com/Aniket-Dhavale-official", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/aniket-dhavale-ab7bb2356", label: "LinkedIn" },
                { icon: Code2, href: leetCodeUrl, label: "LeetCode" },
                { icon: Mail, href: "mailto:aniketvdhavale1801@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full bg-[#10319f] text-white transition-colors hover:bg-teal"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Avatar / Visual */}
          <div className="flex justify-center">
            <DepthSurface strength={11} className="w-[min(100%,390px)] px-3 sm:px-0" surfaceClassName="rounded-full">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-3 rounded-full border border-[#829ed66b] [transform:translateZ(-20px)] sm:-inset-5" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-1 rounded-full border border-[#7294dc65] [transform:translate3d(0,18px,-44px)_scale(1.14)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-[6%] rounded-full bg-[#a8bef4] [transform:translate3d(0,23px,-58px)_scale(1.14)]" />
              <div className="relative aspect-square overflow-hidden rounded-full border-[6px] border-white bg-pale shadow-[0_20px_45px_#00205742] [transform:translateZ(15px)]">
                <ImageWithFallback
                  src={portrait}
                  alt="Portrait of Aniket Dhavale"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute bottom-[5%] right-0 rounded-xl border border-[#dbe5f4] bg-white px-3 py-2.5 shadow-[0_5px_0_#dbe5f4,0_12px_25px_#00205730] [transform:translateZ(58px)] lg:-right-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🏆</span>
                  <div>
                    <p className="font-display text-xs font-bold leading-tight text-ink">SIH 2025</p>
                    <p className="mt-0.5 text-xs leading-tight text-copy">Champion</p>
                  </div>
                </div>
              </div>

              <div className="absolute left-0 top-[8%] rounded-xl border border-[#dbe5f4] bg-white px-3 py-2.5 shadow-[0_5px_0_#dbe5f4,0_12px_25px_#00205730] [transform:translateZ(44px)] lg:-left-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⭐</span>
                  <div>
                    <p className="font-display text-xs font-bold leading-tight text-ink">{currentCgpa} CGPA</p>
                    <p className="mt-0.5 text-xs leading-tight text-copy">Academic</p>
                  </div>
                </div>
              </div>
            </DepthSurface>
          </div>
        </div>

      </div>
      <a href="#about" className="absolute bottom-4 left-1/2 flex min-h-11 -translate-x-1/2 flex-col items-center justify-center gap-1 rounded px-3 text-sm font-extrabold text-ink transition-colors hover:text-action">
        Scroll <ArrowDown size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
