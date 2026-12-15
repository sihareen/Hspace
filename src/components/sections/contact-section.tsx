import { CopyEmailButton } from "@/components/sections/copy-email-button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/components/ui/cn";
import { availability, contactContent } from "@/data/site-content";

const channels = [
  { label: "LinkedIn", href: contactContent.linkedin },
  { label: "GitHub", href: contactContent.github },
  { label: "Instagram", href: contactContent.instagram },
  { label: "WhatsApp", href: contactContent.whatsapp },
] as const;

const focusPanel = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export function ContactSection() {
  const { email } = contactContent;
  const mailto = `mailto:${email}`;
  const [emailLocal, emailDomain] = email.split("@");

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-bg py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-md border border-white/10 bg-[#0b0c0d] text-[#f2f3f4]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-blueprint mask-fade-center opacity-[.05] [--grid:#ffffff]"
            />

            <div className="relative p-6 md:p-10 lg:p-12">
              <h2 id="contact-title" className="sr-only">
                Contact
              </h2>

              <p className="t-eyebrow text-[#8b929a]">
                <span className="text-[#f2f3f4]">06</span> / Contact
              </p>
              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#a8aeb5]">
                Open to collaboration on IoT, embedded systems and telemetry projects.
              </p>

              <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_230px] lg:gap-14">
                <div className="min-w-0">
                  <a
                    href={mailto}
                    className={cn(
                      "inline-block max-w-full font-display text-[clamp(1.25rem,2.6vw+0.5rem,2.5rem)] leading-[1.1] font-bold tracking-[-0.03em] text-[#f2f3f4] [overflow-wrap:anywhere] transition-colors duration-(--dur-fast) hover:text-primary",
                      focusPanel,
                    )}
                  >
                    {emailLocal}
                    <wbr />@{emailDomain}
                  </a>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <CopyEmailButton
                      email={email}
                      label="Copy"
                      className={cn(
                        "inline-flex h-10 items-center gap-2 rounded-xs border border-white/20 px-4 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors duration-(--dur-fast) hover:border-white/40 hover:text-white",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      )}
                    />
                    <a
                      href={mailto}
                      className={cn(
                        "inline-flex h-10 items-center gap-2 rounded-xs bg-primary px-4 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-on-primary transition-colors duration-(--dur-fast) hover:bg-primary-hover",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      )}
                    >
                      Send email
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                <dl className="space-y-4 lg:border-l lg:border-white/10 lg:pl-8">
                  <div>
                    <dt className="sr-only">Availability</dt>
                    <dd className="flex items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.16em]">
                      <span
                        aria-hidden="true"
                        className={cn("inline-block size-1.5 rounded-full", availability.open ? "bg-primary" : "bg-[#8b929a]")}
                      />
                      <span className={availability.open ? "text-primary" : "text-[#a8aeb5]"}>
                        {availability.open ? "Open to work" : availability.label}
                      </span>
                    </dd>
                  </div>

                  {[
                    { label: "Base", value: "Jakarta, Indonesia" },
                    { label: "Hours", value: "09:00 — 18:00 UTC+7" },
                    { label: "Response", value: "Best via email" },
                  ].map((row) => (
                    <div key={row.label}>
                      <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-[#8b929a]">{row.label}</dt>
                      <dd className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.08em] text-[#d6dade]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-10 h-px bg-white/10" />

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-x-6 gap-y-3">
                  {channels.map((channel) => (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "group inline-flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-[#a8aeb5] transition-colors duration-(--dur-fast) hover:text-white",
                          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                        )}
                      >
                        {channel.label}
                        <span aria-hidden="true" className="text-[#8b929a] transition-colors group-hover:text-primary">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <a
                  href="/cv.pdf"
                  download
                  className={cn(
                    "inline-flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-[#f2f3f4] transition-colors duration-(--dur-fast) hover:text-primary",
                    focusPanel,
                  )}
                >
                  CV.PDF
                  <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-5 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-[#8b929a]">
                <span>Rizkan Harin · IoT &amp; AI engineering</span>
                <span>Jakarta · UTC+7</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
