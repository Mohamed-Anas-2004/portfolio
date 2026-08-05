import { Reveal } from "@/components/Reveal";
import { expertise } from "@/data/content";

export function Expertise() {
  return (
    <section
      id="expertise"
      className="scroll-mt-24 border-t border-rule bg-paper-raised py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="section-label mb-3">03 — What I can do</p>
          <h2 className="max-w-lg font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Skills that translate into results you can see.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-2">
          {expertise.map((area, i) => (
            <Reveal
              key={area.title}
              delay={i * 70}
              className="group bg-paper-raised p-6 transition-colors duration-300 hover:bg-paper sm:p-8"
            >
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-signal transition-transform duration-300 group-hover:translate-x-1">
                0{i + 1}
              </p>
              <h3 className="mt-3 font-serif text-2xl tracking-tight text-ink">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {area.body}
              </p>
              <ul className="mt-5 space-y-2 border-t border-rule pt-4">
                {area.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-[0.75rem] leading-relaxed tracking-[0.02em] text-ink-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
