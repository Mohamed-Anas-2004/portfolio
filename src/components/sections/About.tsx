import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { about, site } from "@/data/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-rule py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto w-full max-w-sm lg:mx-0">
            <div
              className="absolute -inset-3 -z-10 rounded-sm border border-rule transition-transform duration-500 hover:rotate-1"
              aria-hidden
            />
            <div className="overflow-hidden rounded-sm border border-rule bg-figure">
              <Image
                src={site.headshot}
                alt={`${site.name} — professional portrait`}
                width={800}
                height={800}
                className="aspect-square h-auto w-full object-cover object-[50%_18%] transition-transform duration-700 hover:scale-[1.03]"
                priority
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-muted">
              <span>Portrait · 2026</span>
              <span>{site.location}</span>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="section-label mb-3">04 — About me</p>
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              {about.lead}
            </h2>
          </Reveal>

          <div className="mt-6 space-y-4">
            {about.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 24)} delay={i * 60}>
                <p className="text-[0.98rem] leading-relaxed text-ink-soft">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180}>
            <div className="mt-8 border-t border-rule pt-6">
              <p className="section-label mb-3">Right now I’m focused on</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {about.focus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-ink"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
