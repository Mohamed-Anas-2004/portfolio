import { Reveal } from "@/components/Reveal";
import { site } from "@/data/content";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-rule py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <p className="section-label mb-3">06 — Let’s talk</p>
            <h2 className="max-w-xl font-serif text-3xl tracking-tight text-ink sm:text-5xl sm:leading-[1.1]">
              Hiring a data analyst who can explain the numbers?
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              I’m open to full-time data analyst and junior machine-learning
              roles. Happy to walk through my published research, internship
              work, or a take-home analysis.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.resumePath} download className="btn-primary">
                Download résumé
                <span aria-hidden>↓</span>
              </a>
              <a href={`mailto:${site.email}`} className="btn-secondary">
                Email me
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-sm border border-rule bg-paper-raised p-6 sm:p-8">
              <dl className="space-y-5">
                <div>
                  <dt className="section-label">Email</dt>
                  <dd className="mt-1.5">
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all text-lg text-ink link-underline"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="section-label">Phone</dt>
                  <dd className="mt-1.5">
                    <a
                      href={`tel:${site.phone.replace(/\s/g, "")}`}
                      className="text-lg text-ink link-underline"
                    >
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="section-label">LinkedIn</dt>
                  <dd className="mt-1.5">
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg text-ink link-underline"
                    >
                      linkedin.com/in/mohamed-anas-m
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="section-label">Based in</dt>
                  <dd className="mt-1.5 text-lg text-ink">{site.location}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
