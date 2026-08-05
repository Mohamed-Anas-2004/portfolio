"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { MetricSpark } from "@/components/Diagrams";
import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/content";

function BaselineBars() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.querySelectorAll(".bar-grow").forEach((el) => el.classList.add("is-grown"));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.querySelectorAll(".bar-grow").forEach((el, i) => {
            (el as HTMLElement).style.transitionDelay = `${i * 100}ms`;
            el.classList.add("is-grown");
          });
          observer.unobserve(node);
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const bars = [
    { name: "ARIMA", h: "72%" },
    { name: "LSTM", h: "58%" },
    { name: "TCN", h: "50%" },
    { name: "Mine", h: "34%", active: true },
  ];

  return (
    <div ref={ref} className="relative flex h-full min-h-[220px] flex-col justify-between p-5 sm:p-6">
      <div className="plot-grid absolute inset-0 opacity-50" />
      <div className="relative">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-muted">
          Prediction error — lower is better
        </p>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {bars.map((bar) => (
            <div key={bar.name} className="flex flex-col items-center gap-2">
              <div className="flex h-28 w-full items-end rounded-sm bg-figure/60 px-1.5 pb-1.5">
                <div
                  className={`bar-grow w-full rounded-sm ${
                    bar.active ? "bg-signal" : "bg-ink/25"
                  }`}
                  style={{ height: bar.h }}
                />
              </div>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-ink-muted">
                {bar.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="relative mt-4 font-mono text-[0.65rem] text-ink-muted">
        Shorter bar = more accurate · my model on the right
      </p>
    </div>
  );
}

function ProjectVisual({ id }: { id: string }) {
  if (id === "hs-transtcn") return <BaselineBars />;

  if (id === "house-price") {
    return (
      <div className="relative flex h-full min-h-[220px] flex-col justify-between p-5 sm:p-6">
        <div className="plot-grid absolute inset-0 opacity-50" />
        <div className="relative">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-muted">
            Price estimates over features
          </p>
          <div className="mt-6">
            <MetricSpark
              values={[12, 18, 16, 24, 22, 30, 28, 36, 34, 42]}
              accent="ink"
            />
          </div>
        </div>
        <p className="relative font-mono text-[0.65rem] text-ink-muted">
          Multiple linear regression · Dec 2024
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[220px] flex-col justify-between p-5 sm:p-6">
      <div className="plot-grid absolute inset-0 opacity-50" />
      <div className="relative space-y-3">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-muted">
          How the work flowed
        </p>
        {["Messy raw data", "Clean · analyse · query", "Dashboard · decision"].map(
          (step, i) => (
            <div
              key={step}
              className="flex items-center gap-3 border border-rule bg-paper-raised/80 px-3 py-2 transition-colors hover:border-signal/40"
            >
              <span className="font-mono text-[0.65rem] text-signal">0{i + 1}</span>
              <span className="text-sm text-ink">{step}</span>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

export function SelectedWork() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-label mb-3">01 — Selected work</p>
              <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
                Proof, not buzzwords.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted sm:text-right">
              Real projects with a clear problem, what I did, and what came out
              of it — written so anyone can follow.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <article className="card-lift overflow-hidden rounded-sm border border-rule bg-paper-raised">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-rule lg:border-b-0 lg:border-r">
                <ProjectVisual id={featured.id} />
              </div>
              <div className="flex flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="section-label">{featured.visualLabel}</span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-signal">
                    {featured.type}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl tracking-tight text-ink">
                  {featured.title}
                </h3>
                <p className="mt-1 text-ink-soft">{featured.subtitle}</p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">
                  {featured.plain}
                </p>

                <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-rule py-4">
                  {featured.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="section-label">{m.label}</dt>
                      <dd className="mt-1 font-serif text-2xl text-ink">
                        <CountUp
                          value={m.value}
                          decimals={m.decimals}
                          suffix={m.suffix}
                        />
                      </dd>
                      <dd className="mt-0.5 text-[0.65rem] leading-tight text-ink-muted">
                        {m.plain}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-rule px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:border-signal/50 hover:text-signal"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {featured.href && (
                  <div className="mt-8">
                    <Link
                      href={featured.href}
                      className="group inline-flex items-center gap-2 font-medium text-ink link-underline"
                    >
                      Read the full story
                      <span
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden
                      >
                        →
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((project, i) => (
            <Reveal key={project.id} delay={i * 80} as="article">
              <div className="card-lift flex h-full flex-col overflow-hidden rounded-sm border border-rule bg-paper-raised">
                <div className="border-b border-rule">
                  <ProjectVisual id={project.id} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="section-label">{project.visualLabel}</span>
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-muted">
                      {project.date}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{project.subtitle}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">
                    {project.plain}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-rule px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-soft"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
