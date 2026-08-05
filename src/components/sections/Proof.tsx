import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { proof } from "@/data/content";

export function Proof() {
  return (
    <section aria-label="Highlights" className="border-y border-rule bg-paper-raised">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-rule sm:grid-cols-4">
        {proof.map((item, i) => (
          <Reveal
            key={item.label}
            delay={i * 70}
            className="group bg-paper-raised px-5 py-7 transition-colors duration-300 hover:bg-paper sm:px-6 sm:py-8"
          >
            <p className="section-label">{item.label}</p>
            <p className="mt-2 font-serif text-2xl tracking-tight text-ink sm:text-[1.7rem]">
              <CountUp
                value={item.value}
                decimals={item.decimals}
                prefix={item.prefix}
                suffix={item.suffix}
              />
            </p>
            <p className="mt-2 text-sm leading-snug text-ink-muted">{item.detail}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
