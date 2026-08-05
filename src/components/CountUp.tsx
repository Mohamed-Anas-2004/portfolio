"use client";

import { useEffect, useRef, useState } from "react";
import { useCountUp } from "@/hooks/useMotion";

type CountUpProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
};

export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
  duration = 1400,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || start) return;

    const tryStart = () => {
      const rect = node.getBoundingClientRect();
      const visible =
        rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
      if (visible) setStart(true);
    };

    // Catch elements already on screen (including after reveal animations).
    const raf = requestAnimationFrame(() => {
      tryStart();
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStart(true);
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(node);
    window.addEventListener("scroll", tryStart, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", tryStart);
    };
  }, [start]);

  const current = useCountUp(value, { decimals, duration, start });
  const formatted =
    decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
