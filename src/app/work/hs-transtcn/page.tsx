import type { Metadata } from "next";
import Link from "next/link";
import { ArchitectureDiagram } from "@/components/Diagrams";
import { CountUp } from "@/components/CountUp";
import { ForecastChart } from "@/components/ForecastChart";
import { Reveal } from "@/components/Reveal";
import { projects, site } from "@/data/content";

const project = projects[0];

export const metadata: Metadata = {
  title: "HS-TransTCN — Case Study",
  description:
    "How Mohamed Anas M co-built HS-TransTCN, a forecasting model that hit 88.7% accuracy and beat four standard methods — published in IJERT.",
  openGraph: {
    title: "HS-TransTCN — Case Study · Mohamed Anas M",
    description:
      "Peer-reviewed forecasting research, explained clearly: the problem, the approach, the numbers, and the dashboard.",
  },
};

export default function HsTranstcnPage() {
  return (
    <article className="pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <nav className="mb-8 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-muted">
            <Link href="/#work" className="link-underline hover:text-signal">
              Work
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-ink">HS-TransTCN</span>
          </nav>
        </Reveal>

        <Reveal>
          <p className="section-label mb-4 inline-flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-signal" aria-hidden />
            {project.type} · {project.date}
          </p>
          <h1 className="max-w-3xl font-serif text-4xl tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{project.subtitle}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">
            {project.plain}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <dl className="mt-10 grid grid-cols-2 gap-4 border-y border-rule py-6 sm:grid-cols-4">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt className="section-label">{m.label}</dt>
                <dd className="mt-1 font-serif text-3xl text-ink">
                  <CountUp
                    value={m.value}
                    decimals={m.decimals}
                    suffix={m.suffix}
                  />
                </dd>
                <dd className="mt-1 text-xs text-ink-muted">{m.plain}</dd>
              </div>
            ))}
            <div>
              <dt className="section-label">Published in</dt>
              <dd className="mt-1 font-serif text-xl text-ink">IJERT 15.04</dd>
              <dd className="mt-1 text-xs text-ink-muted">Peer-reviewed journal</dd>
            </div>
          </dl>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div className="space-y-10">
            <Reveal as="section">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                The problem
              </h2>
              <p className="mt-3 leading-relaxed text-ink-soft">
                {project.situation}
              </p>
            </Reveal>

            <Reveal as="section">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                What I did
              </h2>
              <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-signal">
                {project.role}
              </p>
              <p className="mt-3 leading-relaxed text-ink-soft">
                {project.contribution}
              </p>
            </Reveal>

            <Reveal as="section">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                How it works — simply
              </h2>
              <ol className="mt-4 space-y-4">
                {project.approach.map((step, i) => (
                  <li key={step.step} className="flex gap-4">
                    <span className="mt-0.5 font-mono text-[0.7rem] text-signal">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-ink">{step.step}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal as="section">
              <h2 className="font-serif text-2xl tracking-tight text-ink">
                The result
              </h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{project.result}</p>
              <p className="mt-4 text-sm text-ink-muted">
                Citation: International Journal of Engineering Research &amp;
                Technology (IJERT), Vol. 15, Issue 04 · ISSN 2278-0181.
              </p>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal>
              <ArchitectureDiagram />
            </Reveal>
            <Reveal delay={80}>
              <ForecastChart />
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-sm border border-rule bg-paper-raised p-5">
                <p className="section-label mb-3">Tools used</p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-rule px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-soft"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="mb-20 mt-16 flex flex-col gap-4 rounded-sm border border-rule bg-paper-raised p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-serif text-2xl text-ink">Want the short version?</p>
              <p className="mt-1 text-sm text-ink-muted">
                Grab the résumé, or email me to talk through the research.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={site.resumePath} download className="btn-primary">
                Download résumé
              </a>
              <Link href="/#contact" className="btn-secondary">
                Contact
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
