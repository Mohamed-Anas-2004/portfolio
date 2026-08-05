"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;

      const sections: { id: string; top: number }[] = [];
      for (const item of nav) {
        const el = document.getElementById(item.id);
        if (el) sections.push({ id: item.id, top: el.getBoundingClientRect().top });
      }

      if (sections.length === 0) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }

      // The last section whose top has crossed a line a third down the viewport.
      const line = window.innerHeight * 0.34;
      const passed = sections.filter((s) => s.top <= line);
      setActive(passed.length > 0 ? passed[passed.length - 1].id : "");
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-rule/80 bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-2 font-serif text-lg tracking-tight text-ink"
          onClick={() => setOpen(false)}
        >
          <span>{site.name}</span>
          <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink-muted transition-colors group-hover:text-signal sm:inline">
            / portfolio
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-active={active === item.id}
              className="nav-link font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-signal"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.resumePath}
            download
            className="btn-primary !px-4 !py-2 text-sm"
          >
            Résumé
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule-strong transition-colors hover:border-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 block h-px w-full bg-ink transition-transform duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-px w-full bg-ink transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-full bg-ink transition-transform duration-300 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-rule bg-paper px-5 py-6 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-3 font-serif text-2xl text-ink transition-colors hover:text-signal"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={site.resumePath}
                download
                className="btn-primary w-full"
                onClick={() => setOpen(false)}
              >
                Download résumé
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
