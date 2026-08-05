import { site } from "@/data/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-paper-raised">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-serif text-xl text-ink">{site.name}</p>
          <p className="mt-1 max-w-sm text-sm text-ink-muted">
            Data analyst · predictive modeling · decision-ready insight.
            Based in {site.location}.
          </p>
        </div>
        <div className="flex flex-col gap-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-soft sm:items-end">
          <a className="link-underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a
            className="link-underline"
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <p className="pt-2 text-ink-muted">© {year} · Built as a research note</p>
        </div>
      </div>
    </footer>
  );
}
