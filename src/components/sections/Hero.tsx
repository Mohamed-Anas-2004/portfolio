"use client";

import { useEffect, useState } from "react";
import { ForecastChart } from "@/components/ForecastChart";
import { Reveal } from "@/components/Reveal";
import { hero } from "@/data/content";

export function Hero() {
  const [linesReady, setLinesReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.requestAnimationFrame(() => setLinesReady(true));
    if (reduce) {
      // still go through rAF so the setState isn't sync in the effect body
    }
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-y-0 left-[max(0px,calc(50%-36rem))] hidden w-px horizon-line opacity-60 lg:block" />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-24">
        <div>
          <Reveal>
            <p className="section-label mb-5 inline-flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-signal" aria-hidden />
              {hero.eyebrow}
            </p>
          </Reveal>

          <h1 className="max-w-xl font-serif text-[2.35rem] leading-[1.12] tracking-tight text-ink sm:text-5xl sm:leading-[1.08] lg:text-[3.25rem]">
            {hero.headlineLines.map((line, i) => (
              <span
                key={line}
                className={`hero-line ${linesReady ? "is-visible" : ""}`}
                style={{ transitionDelay: `${120 + i * 140}ms` }}
              >
                <span>{line}</span>
              </span>
            ))}
          </h1>

          <Reveal delay={280}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {hero.subhead}
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={hero.primaryCta.href} download className="btn-primary">
                {hero.primaryCta.label}
                <span aria-hidden>↓</span>
              </a>
              <a href={hero.secondaryCta.href} className="btn-secondary">
                {hero.secondaryCta.label}
              </a>
            </div>
          </Reveal>

          <Reveal delay={440}>
            <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-rule pt-6 sm:grid-cols-3">
              {hero.credibility.map((item) => (
                <div key={item.label}>
                  <dt className="section-label">{item.label}</dt>
                  <dd className="mt-1.5 font-serif text-lg text-ink">
                    {item.value}
                  </dd>
                  <dd className="text-xs text-ink-muted">{item.hint}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:pt-8">
          <ForecastChart />
          <p className="mt-3 font-mono text-[0.65rem] leading-relaxed tracking-[0.06em] text-ink-muted">
            A simple picture of what forecasting means — past data on the left,
            prediction on the right. Inspired by my published research.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
