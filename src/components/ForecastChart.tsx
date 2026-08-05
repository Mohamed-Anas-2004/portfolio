"use client";

import { useEffect, useRef } from "react";

export function ForecastChart({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.querySelectorAll(".chart-draw, .chart-fade").forEach((el) => {
        el.classList.add("is-drawn");
      });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.querySelectorAll(".chart-draw, .chart-fade").forEach((el) => {
            el.classList.add("is-drawn");
          });
          observer.unobserve(node);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const actual =
    "M24 148 C48 146, 60 120, 78 118 C96 116, 108 138, 126 128 C144 118, 156 92, 174 96 C192 100, 204 128, 222 118 C240 108, 252 84, 270 78 C288 72, 300 90, 318 86 C336 82, 348 60, 366 64";
  const predicted =
    "M174 96 C192 100, 204 122, 222 114 C240 106, 252 88, 270 82 C288 76, 300 94, 318 90 C336 86, 348 68, 366 70 C378 72, 390 58, 408 62";

  return (
    <figure
      ref={ref as never}
      className={`relative overflow-hidden rounded-sm border border-rule bg-paper-raised ${className}`}
      aria-label="Illustrative forecast chart showing past data and a predicted future"
    >
      <div className="plot-grid absolute inset-0 opacity-70" aria-hidden />
      <div className="relative flex items-center justify-between border-b border-rule px-4 py-2.5">
        <figcaption className="section-label">Fig. 00 — How forecasting looks</figcaption>
        <div className="flex items-center gap-4 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-px w-4 bg-ink" aria-hidden />
            What happened
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-px w-4 border-t border-dashed border-forecast"
              aria-hidden
            />
            What we predict
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 440 200"
        className="relative h-auto w-full"
        role="img"
        aria-hidden="true"
        pathLength={1}
      >
        {[40, 80, 120, 160].map((y) => (
          <line
            key={y}
            x1="24"
            x2="416"
            y1={y}
            y2={y}
            stroke="currentColor"
            strokeOpacity="0.08"
          />
        ))}

        <g className="chart-fade">
          <line
            x1="174"
            x2="174"
            y1="24"
            y2="176"
            stroke="#c45c3e"
            strokeOpacity="0.55"
            strokeDasharray="3 4"
          />
          <text
            x="178"
            y="34"
            fill="#c45c3e"
            fontSize="9"
            fontFamily="ui-monospace, monospace"
            letterSpacing="0.08em"
          >
            TODAY
          </text>
        </g>

        <path
          className="chart-fade"
          d="M174 96 C192 100, 204 122, 222 114 C240 106, 252 88, 270 82 C288 76, 300 94, 318 90 C336 86, 348 68, 366 70 C378 72, 390 58, 408 62 L408 92 C390 88, 378 100, 366 98 C348 96, 336 110, 318 114 C300 118, 288 100, 270 106 C252 112, 240 128, 222 136 C204 144, 192 124, 174 120 Z"
          fill="#3d6b6b"
          fillOpacity="0.12"
        />

        <path
          className="chart-draw"
          pathLength={1}
          d={actual}
          fill="none"
          stroke="#1c1917"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transitionDelay: "100ms" }}
        />
        <path
          className="chart-draw"
          pathLength={1}
          d={predicted}
          fill="none"
          stroke="#3d6b6b"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="5 4"
          style={{ transitionDelay: "500ms" }}
        />

        <g className="chart-fade">
          <circle cx="174" cy="96" r="3.5" fill="#c45c3e" />
          <circle cx="408" cy="62" r="3.5" fill="#3d6b6b" />
        </g>
      </svg>

      <div className="flex items-center justify-between border-t border-rule px-4 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink-muted">
        <span>Past data</span>
        <span className="text-forecast">Looking ahead →</span>
      </div>
    </figure>
  );
}
