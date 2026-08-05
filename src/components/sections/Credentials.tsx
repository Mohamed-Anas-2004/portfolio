import { Reveal } from "@/components/Reveal";
import { activities, certifications, education } from "@/data/content";

export function Credentials() {
  return (
    <section
      id="credentials"
      className="scroll-mt-24 border-t border-rule bg-paper-raised py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="section-label mb-3">05 — Education & credentials</p>
          <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            The foundation behind the work.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <article className="card-lift h-full rounded-sm border border-rule bg-paper p-6 sm:p-8">
              <p className="section-label">Education</p>
              <h3 className="mt-4 font-serif text-2xl tracking-tight text-ink">
                {education.degree}
              </h3>
              <p className="mt-1 text-lg text-ink-soft">{education.field}</p>
              <p className="mt-4 text-sm text-ink-muted">{education.school}</p>
              <p className="text-sm text-ink-muted">{education.place}</p>
              <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-signal">
                {education.dates}
              </p>
            </article>
          </Reveal>

          <Reveal delay={80}>
            <article className="rounded-sm border border-rule bg-paper p-6 sm:p-8">
              <p className="section-label mb-5">Certifications & training</p>
              <ul className="divide-y divide-rule">
                {certifications.map((cert) => (
                  <li
                    key={cert.name + cert.issuer}
                    className="flex flex-col gap-1 py-3.5 transition-colors first:pt-0 last:pb-0 hover:bg-paper-raised/60 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-2 sm:-mx-2 sm:rounded-sm"
                  >
                    <div>
                      <p className="font-medium text-ink">{cert.name}</p>
                      <p className="text-sm text-ink-muted">
                        {cert.issuer}
                        {cert.note ? ` · ${cert.note}` : ""}
                      </p>
                    </div>
                    {cert.date && (
                      <p className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-muted">
                        {cert.date}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-8 rounded-sm border border-rule bg-paper p-6 sm:p-8">
            <p className="section-label mb-4">Also involved in</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {activities.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-ink-soft before:mr-2 before:text-signal before:content-['·']"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
