import { Reveal } from "@/components/Reveal";
import { experience } from "@/data/content";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="section-label mb-3">02 — Experience</p>
          <h2 className="max-w-xl font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Internships where the work had to ship.
          </h2>
        </Reveal>

        <ol className="relative mt-14 space-y-0">
          <div
            className="absolute left-[0.55rem] top-2 bottom-2 w-px bg-rule-strong sm:left-[0.7rem]"
            aria-hidden
          />
          {experience.map((job, i) => (
            <Reveal key={job.role + job.org} delay={i * 90} as="li">
              <div className="relative grid gap-4 pb-12 pl-8 sm:grid-cols-[11rem_1fr] sm:gap-10 sm:pl-12">
                <span
                  className="absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-rule-strong bg-paper"
                  aria-hidden
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                </span>

                <div>
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-muted">
                    {job.dates}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{job.location}</p>
                </div>

                <div>
                  <h3 className="font-serif text-2xl tracking-tight text-ink">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-ink-soft">{job.org}</p>
                  <p className="mt-2 text-sm text-ink-muted">{job.summary}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-4 text-[0.95rem] leading-relaxed text-ink-soft before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-rule-strong"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
