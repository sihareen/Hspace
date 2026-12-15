import { FiArrowDown, FiDownload } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import { SignalDot } from "@/components/ui/signal-dot";
import { availability, contactContent } from "@/data/site-content";

const techStack = [
  "Raspberry Pi",
  "ESP32",
  "Arduino",
  "Docker",
  "Python",
  "C/C++",
  "KiCad",
  "Laravel",
  "MQTT",
  "YOLOv8",
];

const systemInfo = [
  { key: "name", value: "Muhammad Rizkan Harin Faza" },
  { key: "role", value: "Electrical Engineer" },
  { key: "at", value: "Bhinneka Nusantara Mandiri" },
  { key: "focus", value: "Embedded · IoT · Edge AI" },
  { key: "base", value: "Jakarta, Indonesia" },
];

const stats = [
  { value: "3+", label: "Years" },
  { value: "10+", label: "Projects" },
  { value: "15+", label: "Stack" },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative scroll-mt-20 overflow-hidden border-b border-line bg-bg"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 ghost-grid opacity-[0.03]" />

      <div className="relative container-page grid gap-10 py-16 sm:py-20 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        {/* Left: outcome statement + CTAs */}
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em]">
            <span className="w-full font-semibold tracking-[0.14em] text-primary sm:w-auto">
              Muhammad Rizkan Harin Faza
            </span>
            <span aria-hidden="true" className="hidden text-ink-3 sm:inline">
              ·
            </span>
            <span className="text-ink-3">IoT &amp; AI Engineer</span>
            <span aria-hidden="true" className="hidden text-ink-3 sm:inline">
              ·
            </span>
            <span className="inline-flex items-center gap-2 text-ink-3">
              {availability.open ? (
                <SignalDot />
              ) : (
                <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-ink-3" />
              )}
              {availability.label}
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(1.9rem,1.3rem+3.65vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance text-ink"
          >
            Systems that stay
            <br />
            <span className="text-primary">online.</span>
          </h1>

          <div aria-hidden="true" className="mt-7 h-[3px] w-16 bg-primary" />

          <p className="mt-7 max-w-[48ch] t-hero-sub">
            Field-deployed monitoring for coastal, industrial and remote sites — embedded firmware,
            telemetry, and the dashboards that make the data usable.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="#projects" variant="primary" className="grow basis-40 sm:grow-0 sm:basis-auto">
              <FiArrowDown aria-hidden="true" />
              View projects
            </Button>
            <Button href="/cv.pdf" download variant="secondary" className="grow basis-40 sm:grow-0 sm:basis-auto">
              <FiDownload aria-hidden="true" />
              Download CV
            </Button>
          </div>
        </div>

        {/* Right: terminal identity card */}
        <div className="crop-marks mx-auto w-full max-w-[440px] lg:mr-0">
          <div className="overflow-hidden rounded-md bg-inverse text-on-inverse shadow-(--shadow-pop) dark:border dark:border-line dark:bg-surface-2 dark:text-ink">
            {/* Terminal title bar */}
            <div className="flex items-center gap-3 border-b border-on-inverse/10 px-4 py-2.5 dark:border-line">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </span>
              <span className="font-mono text-[0.6875rem] tracking-wide text-on-inverse/50 dark:text-ink-3">
                rizkan@workstation
              </span>
            </div>

            {/* Terminal content */}
            <div className="space-y-5 p-5 font-mono text-sm leading-relaxed">
              {/* whoami */}
              <div>
                <p className="text-xs text-on-inverse/40 dark:text-ink-3">
                  <span className="text-accent">$</span> whoami
                </p>
                <dl className="mt-2.5 space-y-1">
                  {systemInfo.map((row) => (
                    <div key={row.key} className="flex gap-3">
                      <dt className="w-12 shrink-0 text-xs text-on-inverse/40 dark:text-ink-3">{row.key}</dt>
                      <dd className="text-xs font-medium text-on-inverse dark:text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* skills */}
              <div>
                <p className="text-xs text-on-inverse/40 dark:text-ink-3">
                  <span className="text-accent">$</span> skills --list
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex h-5.5 items-center rounded-xs border border-on-inverse/15 bg-on-inverse/5 px-2 text-[0.625rem] text-on-inverse/70 dark:border-line dark:bg-surface dark:text-ink-2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* stats */}
              <div className="border-t border-on-inverse/10 pt-4 dark:border-line">
                <p className="mb-3 text-xs text-on-inverse/40 dark:text-ink-3">
                  <span className="text-accent">$</span> stats
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-lg font-bold text-on-inverse dark:text-ink">{stat.value}</p>
                      <p className="text-[0.625rem] uppercase tracking-wider text-on-inverse/40 dark:text-ink-3">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* status */}
              <div className="flex items-center justify-between border-t border-on-inverse/10 pt-4 dark:border-line">
                <div className="flex items-center gap-2 text-xs">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-on-inverse/40 dark:bg-ink-3" />
                  <span className="text-on-inverse/50 dark:text-ink-3">Employed at BNM</span>
                </div>
                <a
                  href={contactContent.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-on-inverse/40 transition-colors duration-(--dur-fast) hover:text-on-inverse dark:text-ink-3 dark:hover:text-ink"
                >
                  @sihareen
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
